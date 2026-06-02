import { Host } from 'unet'
import { decodeENV, Uid, Now, ulog, ushort } from 'utils'
import { DataTypes, Model, ModelStatic } from 'sequelize'
import { Sequelize, Op } from 'sequelize'

const { me } = decodeENV()

export class Event {

    public local: Host
    public sequelize: Sequelize

    public name = 'events'
    public collection: ModelStatic<Model<any, any>> & any
    public data: any = {}

    constructor({ local, sequelize }: { local: Host, sequelize: Sequelize }) {

        this.local = local
        this.sequelize = sequelize

        this.table_build()
        this.table_serve()

    }

    table_build = () => {

        this.collection = this.sequelize.define(this.name, {

            id: { primaryKey: true, type: DataTypes.STRING, defaultValue: () => Uid() },
            type: { type: DataTypes.STRING, defaultValue: '' },
            name: { type: DataTypes.STRING, defaultValue: '' },
            data: { type: DataTypes.TEXT, defaultValue: '' },
            src: { type: DataTypes.STRING, defaultValue: me },
            dst: { type: DataTypes.STRING, defaultValue: '' },
            createdAt: { type: DataTypes.STRING, defaultValue: () => Now() },
            updatedAt: { type: DataTypes.STRING, defaultValue: () => Now() },
            deletedAt: { type: DataTypes.STRING, defaultValue: null },

        }, {
            indexes: [
                { unique: false, name: 'Type_index', using: 'BTREE', fields: ['type'] },
                { unique: false, name: 'Source_index', using: 'BTREE', fields: ['src'] },
                { unique: false, name: 'Destination_index', using: 'BTREE', fields: ['dst'] },
                { unique: false, name: 'CreatedAt_index', using: 'BTREE', fields: ['createdAt'] },
                { unique: false, name: 'UpdatedAt_index', using: 'BTREE', fields: ['updatedAt'] },
            ]
        })

    }

    table_serve = () => {

        this.local.on(`get-${this.name}-all`, async (req: any) => {

            const key = `GET:ALL:${ushort()}`

            try {

                ulog(key, 'req', `Collect pulling`, `cloud`, `db`)
                const rows = await this.getAll(req.query)
                ulog(key, 'then', `Found ${rows?.length} items`, `db`, `cloud`)
                return rows

            } catch (err: any) {

                ulog(key, 'catch', err.message, 'cloud', 'vehicle')
                return []

            }

        })

        this.local.on(`get-${this.name}-status`, async (req: any) => {

            const key = `GET:STATUS:${ushort()}`

            try {

                ulog(key, 'req', `Collect pulling`, `cloud`, `db`)
                const rows = await this.getStatus(req.query)
                ulog(key, 'then', `Found ${rows?.length} items`, `db`, `cloud`)
                return rows

            } catch (err: any) {

                ulog(key, 'catch', err.message, 'cloud', 'vehicle')
                return []

            }

        })

        this.local.on(`get-${this.name}-shot-actual`, async (req: any) => {

            const { src, type, name } = req.query

            const where: any = {}
            if (src) where['src'] = { [Op.in]: src.split(',') }
            if (type) where['type'] = type

            const items = await this.collection.findAll({
                where: {
                    ...where,
                    name: { [Op.like]: `${name}-%` },
                    deletedAt: null,
                },
                order: [['createdAt', 'DESC']],
                raw: true,
            })

            return items

        })

    }

    /*** *** *** @___Table_Queries___ *** *** ***/
    /**
     * Explain: When saving replicated data we update createAt with Now()
     * So you can assume the updatedAt as time where source ( or slave ) written time
     */

    getAll = async ({ id = '', createdAt = '', limit = 10 }) => (await this.collection.findAll({
        where: {
            createdAt: { [Op.gte]: createdAt },
            [Op.or]: [
                { createdAt: { [Op.gt]: createdAt } },
                { id: { [Op.gt]: id }, createdAt: { [Op.eq]: createdAt } }
            ],
            deletedAt: null,
        },
        order: [['createdAt', 'ASC'], ['id', 'ASC']],
        limit: limit,
        raw: true,
    })).filter((e: any) => e.dst === 'master')

    getStatus = async ({ id = '', createdAt = '', limit = 10 }) => (await this.collection.findAll({
        where: {
            createdAt: { [Op.gte]: createdAt }, /** Just for using index **/
            [Op.or]: [
                { createdAt: { [Op.gt]: createdAt } },
                { id: { [Op.gt]: id }, createdAt: { [Op.eq]: createdAt } }
            ],
            deletedAt: null,
        },
        order: [['createdAt', 'ASC'], ['id', 'ASC']],
        limit: limit,
        raw: true,
    })).filter((e: any) => e.type === 'status' && e.dst === 'master')

}