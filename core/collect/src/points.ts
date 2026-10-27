import { Host, Connection } from 'unet'
import { Sequelize, DataTypes, Model, ModelStatic, Op, QueryTypes } from 'sequelize'
import { AsyncWait, Jfy, Now, Uid, Safe, Loop, dateFormat, moment, log } from 'utils'

export class Points {

    public name = 'points'
    public local: Host
    public core_data: Connection
    public sequelize: Sequelize
    public collection: ModelStatic<Model<any, any>> & any

    _ = {
        days: 7,
        limit: 1000,
        threshold: 0.1,
        cache_max: 10000,
    }

    cache = new Map<string, { e: number, n: number, z: number }>()

    constructor({ local, core_data, sequelize }: { local: Host, core_data: Connection, sequelize: Sequelize }, run_background: boolean) {

        this.local = local
        this.core_data = core_data
        this.sequelize = sequelize

        this.table_build()
        this.table_serve()
        this.table_event()

        run_background && this.scheduler()

    }

    table_build = () => {

        this.collection = this.sequelize.define(this.name, {
            id: { primaryKey: true, type: DataTypes.STRING, defaultValue: () => Uid() },
            type: { type: DataTypes.STRING, defaultValue: '' },
            prefix: { type: DataTypes.STRING, defaultValue: '' },
            geom: { type: DataTypes.GEOMETRY('POINTZ', 0), defaultValue: null },
            data: { type: DataTypes.STRING, defaultValue: '' },
            createdAt: { type: DataTypes.STRING, defaultValue: () => Now() },
            updatedAt: { type: DataTypes.STRING, defaultValue: () => Now() },
            deletedAt: { type: DataTypes.STRING, defaultValue: null },
        }, {
            indexes: [
                { unique: false, name: `${this.name}_type_index`, using: 'BTREE', fields: ['type'] },
                { unique: false, name: `${this.name}_prefix_index`, using: 'BTREE', fields: ['prefix'] },
                { unique: false, name: `${this.name}_updatedat_index`, using: 'BTREE', fields: ['updatedAt'] },
                { unique: false, name: `${this.name}_combo_index`, using: 'BTREE', fields: ['type', 'prefix', 'updatedAt'] },
                { unique: false, name: `${this.name}_prefix_recent_index`, using: 'BTREE', fields: ['prefix', { name: 'updatedAt', order: 'DESC' }] },
                { unique: false, name: `${this.name}_geom_index`, using: 'GIST', fields: ['geom'] },
            ]
        })

    }

    table_event = () => {

        this.collection.afterCreate(() => this.local.emit(this.name, 'create'))
        this.collection.afterUpdate(() => this.local.emit(this.name, 'update'))
        this.collection.afterUpsert(() => this.local.emit(this.name, 'upsert'))
        this.collection.afterSync(() => this.tune())

    }

    table_serve = () => {

        this.local.on(`get-${this.name}`, async ({ query }: any) => await this.get(query))
        this.local.on(`set-${this.name}`, async ({ query }: any) => await this.set(query), true, 4)
        this.local.on(`find-${this.name}`, async ({ user, query }: any) => await this.find({ user, query }), true, 2)
        this.local.on(`surface-${this.name}`, async ({ user, query }: any) => await this.surface({ user, query }), true, 2)
        this.local.on(`mesh-${this.name}`, async ({ user, query }: any) => await this.mesh({ user, query }), true, 2)

    }

    /*** *** *** @___Table_Queries___ *** *** ***/
    get = async (query: any) => await this.collection.findAll({ where: { ...query, deletedAt: null }, order: [['updatedAt', 'ASC']] })
    set = async (query: any) => await this.collection.upsert({ ...query, updatedAt: Now() }, { returning: true, raw: true })

    /*** *** *** @___Table_Tuning___ *** *** ***/

    tune = async () => {

        const targets = [
            { name: `${this.name}_prefix_index`, needs: 'text_pattern_ops', create: `CREATE INDEX ${this.name}_prefix_index ON ${this.name} (prefix text_pattern_ops)` },
            { name: `${this.name}_combo_index`, needs: 'text_pattern_ops', create: `CREATE INDEX ${this.name}_combo_index ON ${this.name} (type, prefix text_pattern_ops, "updatedAt")` },
            { name: `${this.name}_geom_index`, needs: 'gist_geometry_ops_nd', create: `CREATE INDEX ${this.name}_geom_index ON ${this.name} USING GIST (geom gist_geometry_ops_nd)` },
        ]

        for (const t of targets) {

            const rows: any[] = await this.sequelize.query(
                `SELECT 1 FROM pg_indexes WHERE indexname = :name AND indexdef LIKE :pattern LIMIT 1`,
                { replacements: { name: t.name, pattern: `%${t.needs}%` }, type: QueryTypes.SELECT }
            )

            if (rows.length > 0) continue

            await this.sequelize.query(`DROP INDEX IF EXISTS ${t.name}`)
            await this.sequelize.query(t.create)

        }

    }

    /*** *** *** @___Table_Search___ *** *** ***/

    find = async ({ user, query }: any) => {

        // { proj: '*', type: 'owner', name: 'Tulgaew', level: 5 }
        console.log(` ~ ~ ~ ${user.proj} ~ ~ ~ `)
        console.log(user)
        console.log(query)

        const { Type, Prefix, Polygon, Start, End } = query
        const { Elevation: { x: minZ, y: maxZ } } = query

        const ring = Polygon.map(([e, n]: number[]) => `${e} ${n}`)
        if (ring[0] !== ring[ring.length - 1]) ring.push(ring[0])
        const wkt = `POLYGON((${ring.join(', ')}))`

        const rows = await this.collection.findAll({
            where: {
                type: Type,
                prefix: { [Op.startsWith]: Prefix },
                updatedAt: { [Op.between]: [Start, End] },
                deletedAt: null,
                [Op.and]: [
                    this.sequelize.literal(`ST_Intersects(geom, ST_GeomFromText(:wkt, 4326))`),
                    this.sequelize.literal(`ST_Z(geom) BETWEEN :minZ AND :maxZ`),
                ]
            },
            replacements: { wkt, minZ, maxZ },
            order: [['updatedAt', 'DESC']],
            raw: true,
        } as any)

        console.log(rows)

        return rows

    }

    /*** *** *** @___Surface_Points___ *** *** ***/

    surface = async ({ user, query }: any) => {

        console.log(query)

        const { Type, Prefix, Polygon, Start, End, Grid = 1.0 } = query
        const { Elevation: { x: minZ, y: maxZ } } = query

        const ring = Polygon.map(([e, n]: number[]) => `${e} ${n}`)
        if (ring[0] !== ring[ring.length - 1]) ring.push(ring[0])
        const wkt = `POLYGON((${ring.join(', ')}))`

        const sql = `
            WITH filtered AS (
                SELECT
                    id,
                    prefix,
                    geom,
                    data,
                    "updatedAt",
                    FLOOR(ST_X(geom) / :grid)::int AS gx,
                    FLOOR(ST_Y(geom) / :grid)::int AS gy
                FROM ${this.name}
                WHERE
                    type = :type
                    AND prefix LIKE :prefix
                    AND "updatedAt" BETWEEN :fromDate AND :toDate
                    AND "deletedAt" IS NULL
                    AND ST_Intersects(geom, ST_GeomFromText(:wkt, 4326))
                    AND ST_Z(geom) BETWEEN :minZ AND :maxZ
            )
            SELECT DISTINCT ON (gx, gy)
                id,
                prefix,
                ST_X(geom) AS east,
                ST_Y(geom) AS north,
                ST_Z(geom) AS elevation,
                data,
                "updatedAt"
            FROM filtered
            ORDER BY gx, gy, "updatedAt" DESC
        `

        return await this.sequelize.query(sql, {
            replacements: {
                type: Type,
                prefix: `${Prefix}%`,
                fromDate: Start,
                toDate: End,
                wkt,
                minZ,
                maxZ,
                grid: Grid,
            },
            type: QueryTypes.SELECT,
        })

    }

    /*** *** *** @___Surface_Mesh___ *** *** ***/

    _mesh = async ({ user, query }: any) => {

        const { Type, Prefix, Polygon, Start, End, Grid = 1.0 } = query
        const { Elevation: { x: minZ, y: maxZ } } = query

        const ring = Polygon.map(([e, n]: number[]) => `${e} ${n}`)
        if (ring[0] !== ring[ring.length - 1]) ring.push(ring[0])
        const wkt = `POLYGON((${ring.join(', ')}))`

        const sql = `
            WITH filtered AS (
                SELECT
                    geom,
                    "updatedAt",
                    FLOOR(ST_X(geom) / :grid)::int AS gx,
                    FLOOR(ST_Y(geom) / :grid)::int AS gy
                FROM ${this.name}
                WHERE
                    type = :type
                    AND prefix LIKE :prefix
                    AND "updatedAt" BETWEEN :fromDate AND :toDate
                    AND "deletedAt" IS NULL
                    AND ST_Intersects(geom, ST_GeomFromText(:wkt, 4326))
                    AND ST_Z(geom) BETWEEN :minZ AND :maxZ
            ),
            thinned AS (
                SELECT DISTINCT ON (gx, gy) geom
                FROM filtered
                ORDER BY gx, gy, "updatedAt" DESC
            ),
            tin AS (
                SELECT ST_Intersection(
                    ST_DelaunayTriangles(ST_Collect(geom)),
                    ST_GeomFromText(:wkt, 4326)
                ) AS triangles
                FROM thinned
            )
            SELECT
                (ST_DumpPoints(triangles)).path[2] AS vertex_idx,
                (ST_DumpPoints(triangles)).path[1] AS triangle_idx,
                ST_X((ST_DumpPoints(triangles)).geom) AS x,
                ST_Y((ST_DumpPoints(triangles)).geom) AS y,
                ST_Z((ST_DumpPoints(triangles)).geom) AS z
            FROM tin
            ORDER BY triangle_idx, vertex_idx
        `

        const rows: any[] = await this.sequelize.query(sql, {
            replacements: {
                type: Type,
                prefix: `${Prefix}%`,
                fromDate: Start,
                toDate: End,
                wkt,
                minZ,
                maxZ,
                grid: Grid,
            },
            type: QueryTypes.SELECT,
        })

        const positions: number[] = []
        for (const r of rows) {
            if (r.vertex_idx === 4) continue
            positions.push(Number(r.x), Number(r.y), Number(r.z))
        }

        return {
            positions,
            triangleCount: positions.length / 9,
        }

    }

    /*** *** *** @___Surface_Mesh___ *** *** ***/

    mesh = async ({ user, query }: any) => {

        const { Type, Prefix, Polygon, Start, End, Grid = 2.0 } = query
        const { Elevation: { x: minZ, y: maxZ } } = query

        const ring = Polygon.map(([e, n]: number[]) => `${e} ${n}`)
        if (ring[0] !== ring[ring.length - 1]) ring.push(ring[0])
        const wkt = `POLYGON((${ring.join(', ')}))`

        const sql = `
        WITH filtered AS (
            SELECT
                geom,
                "updatedAt",
                FLOOR(ST_X(geom) / :grid)::int AS gx,
                FLOOR(ST_Y(geom) / :grid)::int AS gy
            FROM ${this.name}
            WHERE
                type = :type
                AND prefix LIKE :prefix
                AND "updatedAt" BETWEEN :fromDate AND :toDate
                AND "deletedAt" IS NULL
                AND ST_Intersects(geom, ST_GeomFromText(:wkt, 4326))
                AND ST_Z(geom) BETWEEN :minZ AND :maxZ
        ),
        thinned AS (
            SELECT DISTINCT ON (gx, gy) geom
            FROM filtered
            ORDER BY gx, gy, "updatedAt" DESC
        ),
        tin AS (
            SELECT (ST_Dump(ST_DelaunayTriangles(ST_Collect(geom)))).geom AS triangle
            FROM thinned
        )
        SELECT
            ST_X(ST_PointN(ST_ExteriorRing(triangle), 1)) AS x1,
            ST_Y(ST_PointN(ST_ExteriorRing(triangle), 1)) AS y1,
            ST_Z(ST_PointN(ST_ExteriorRing(triangle), 1)) AS z1,
            ST_X(ST_PointN(ST_ExteriorRing(triangle), 2)) AS x2,
            ST_Y(ST_PointN(ST_ExteriorRing(triangle), 2)) AS y2,
            ST_Z(ST_PointN(ST_ExteriorRing(triangle), 2)) AS z2,
            ST_X(ST_PointN(ST_ExteriorRing(triangle), 3)) AS x3,
            ST_Y(ST_PointN(ST_ExteriorRing(triangle), 3)) AS y3,
            ST_Z(ST_PointN(ST_ExteriorRing(triangle), 3)) AS z3
        FROM tin
        WHERE GeometryType(triangle) = 'POLYGON'
          AND ST_NumPoints(ST_ExteriorRing(triangle)) = 4
    `

        const rows: any[] = await this.sequelize.query(sql, {
            replacements: {
                type: Type,
                prefix: `${Prefix}%`,
                fromDate: Start,
                toDate: End,
                wkt,
                minZ,
                maxZ,
                grid: Grid,
            },
            type: QueryTypes.SELECT,
        })

        const positions: number[] = []
        for (const r of rows) {
            positions.push(
                Number(r.x1), Number(r.y1), Number(r.z1),
                Number(r.x2), Number(r.y2), Number(r.z2),
                Number(r.x3), Number(r.y3), Number(r.z3),
            )
        }

        return {
            positions,
            triangleCount: rows.length,
        }

    }

    /*** *** *** @___Dedup_Helpers___ *** *** ***/

    cache_get = (k: string) => {

        if (!this.cache.has(k)) return undefined
        const v = this.cache.get(k)!
        this.cache.delete(k)
        this.cache.set(k, v)
        return v

    }

    cache_set = (k: string, v: { e: number, n: number, z: number }) => {

        this.cache.delete(k)
        this.cache.set(k, v)
        if (this.cache.size > this._.cache_max) {
            const oldest = this.cache.keys().next().value as string
            this.cache.delete(oldest)
        }

    }

    last_get = async (prefix: string) => {

        const cached = this.cache_get(prefix)
        if (cached) return cached

        const rows: any[] = await this.sequelize.query(
            `SELECT ST_X(geom) AS e, ST_Y(geom) AS n, ST_Z(geom) AS z
             FROM ${this.name}
             WHERE prefix = :prefix AND "deletedAt" IS NULL
             ORDER BY "updatedAt" DESC
             LIMIT 1`,
            { replacements: { prefix }, type: QueryTypes.SELECT }
        )

        if (!rows.length) return null

        const v = { e: Number(rows[0].e), n: Number(rows[0].n), z: Number(rows[0].z) }
        this.cache_set(prefix, v)
        return v

    }

    dedup_batch = async (batch: any[]) => {

        const out: any[] = []
        const running: Record<string, { e: number, n: number, z: number }> = {}

        for (const p of batch) {

            const ref = running[p.prefix] ?? await this.last_get(p.prefix)
            const d = ref ? Math.hypot(p.east - ref.e, p.north - ref.n, p.elevation - ref.z) : Infinity

            if (d < this._.threshold) continue

            const next = { e: p.east, n: p.north, z: p.elevation }
            running[p.prefix] = next
            this.cache_set(p.prefix, next)

            out.push({
                type: p.type,
                prefix: p.prefix,
                geom: { type: 'Point', coordinates: [p.east, p.north, p.elevation] },
                data: p.data,
                createdAt: p.createdAt,
                updatedAt: p.updatedAt,
                deletedAt: p.deletedAt,
            })

        }

        return out

    }

    /*** *** *** @___Table_Jobs___ *** *** ***/

    last = 0
    todos: any[] = []

    executer = async () => {

        /** ** Data pulling **  **/
        const alias = `[${this.name}.executer]`
        const enums = this.sequelize.models['enums']

        const { value = ',' }: any = (await enums.findOne({ where: { type: 'collect', name: this.name, deletedAt: null }, raw: true }) ?? {})
        const sp = value.split(',')

        const time = sp[1] || moment().add(-(this._.days), 'days').format(dateFormat)
        const rows: any = await this.core_data.get('get-events-all', { id: sp[0], createdAt: time, limit: this._.limit })

        /** ** Data aggregating **  **/
        const points: any = []

        for (const x of rows) {

            const { type: t, src, dst } = x
            const key = `${t}.${src}.${dst}`

            if (t === 'status') {

                try {

                    const { createdAt, updatedAt, deletedAt } = x
                    const parsed: any = Jfy(x.data)
                    const { value, data, data_gps = {}, data_gps1, data_gps2, data_gsm, data_rtcm, data_activity, inj_clients } = parsed
                    const [proj, type, name] = data

                    if (data_gps.hasOwnProperty('T') && typeof data_gps.T === 'string') {

                        const { T, R, G, A } = data_gps

                        data_gps.gps = G
                        data_gps.utm = A
                        data_gps.head = R
                        data_gps.prec2d = '0'
                        data_gps.prec3d = '0'

                    }

                    const { gps = [], utm } = data_gps
                    const [east, north, elevation] = utm

                    const inject = [
                        `${gps[0]},${gps[1]}`,
                        `${data_gps1[1]},${data_gps1[2]}`,
                        `${data_gps2[1]},${data_gps2[2]}`,
                        `${data_gps.prec2d},${data_gps.prec3d}`,
                    ].join('|')

                    const payload = {
                        type: t,
                        prefix: `${proj}.${type}.${name}`,
                        east, north, elevation,
                        data: inject,
                        createdAt, updatedAt, deletedAt
                    }

                    points.push(payload)

                } catch (err: any) { log.warn(`${alias} ${key} In the Loop / ${err.message}`) }

            }

        }

        /** ** Data saving **  **/
        if (rows.length > 0) {

            const filtered = await this.dedup_batch(points)
            if (filtered.length > 0) await this.collection.bulkCreate(filtered)
            log.info(`${alias} Filtered ${points.length - filtered.length}/${points.length} near-duplicates`)

            const item = rows[rows.length - 1]
            await enums.upsert({ type: 'collect', name: this.name, value: `${item.id},${item.createdAt}`, updatedAt: Now() })

        }

    }

    scheduler = () => {

        const alias = `[${this.name}.scheduler]`
        let free = true
        let fail = 0

        this.core_data.on('collect', ({ table }) => table === 'events' && this.todos.push(true))

        Loop(() => ((Date.now() - this.last) >= (10 * 1000)) && Safe(() => {

            this.todos.push(true)
            this.last = Date.now()

        }, `[${this.name}.loop]`), 1000)

        Loop(() => free && Safe(async () => {

            let tStart = Date.now()
            free = false

            try {

                if (this.todos.length > 0) {

                    await this.executer()

                    log.info(`${alias} Todos:${this.todos.length} Fails:${fail} Duration:${Date.now() - tStart}ms`)

                    this.todos = []
                    fail = 0

                }

            } catch (err: any) {

                log.error(`${alias} In the Loop / ${err.message}`) && ++fail

            } finally {

                if (fail >= 25) {

                    log.warn(`${alias} Going to restart the process due to failures ...`)
                    await AsyncWait(2500)
                    process.exit(0)

                } else {

                    free = true
                    await AsyncWait(500)

                }

            }

        }, alias), 500)

    }

}