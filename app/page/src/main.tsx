import { React, Row, Col, Card, Button, Typography, Steps, Tag, Form, Input, Select, Divider, Space, Drawer, Menu, Grid, Tabs, Descriptions, theme, notification, message } from 'uweb'
import {
    MenuOutlined, CarOutlined, SoundOutlined, IdcardOutlined, AppstoreOutlined, CodeOutlined, SyncOutlined, CheckOutlined,
    SafetyOutlined, TeamOutlined, ThunderboltOutlined, GlobalOutlined, MailOutlined, PhoneOutlined,
    EnvironmentOutlined, BulbOutlined, BulbFilled, ArrowRightOutlined, DashboardOutlined, ClockCircleOutlined,
    AlertOutlined, AimOutlined, DeploymentUnitOutlined, FileTextOutlined, WifiOutlined, ApiOutlined, AudioOutlined,
    BarChartOutlined, LinkOutlined,
} from '@ant-design/icons'
import styled, { createGlobalStyle } from 'styled-components'

const { Title, Paragraph, Text } = Typography

// Address is a placeholder — replace with real company info
const COMPANY = {
    name: 'Mine Fusion Solutions',
    short: 'MFS',
    tagline: 'Connected mining, from pit to report.',
    email: 'altankhundaga.b@gmail.com',
    phone: '8806 5530',
    tel: '+97688065530',
    address: 'Ulaanbaatar, Mongolia',
}

const NAV = [
    { id: 'products', label: 'Products' },
    { id: 'fleet', label: 'Fleet' },
    { id: 'radio', label: 'Radio' },
    { id: 'rfid', label: 'RFID' },
    { id: 'partnership', label: 'Partnership' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
]

const STATS = [
    { value: '3', label: 'Core product lines' },
    { value: '2 cm', label: 'RTK positioning accuracy' },
    { value: '24/7', label: 'Real-time fleet telemetry' },
    { value: 'Custom', label: 'Hardware & software development' },
]

const PRODUCTS = [
    {
        icon: <CarOutlined />, title: 'Fleet Management System',
        text: 'MFS Link — real-time visibility and control of every machine on site.',
        features: ['Live tracking of trucks, excavators, dozers and drills', 'Haul cycle, payload and production tracking', 'Centimetre-level RTK GNSS positioning', 'Shift reports, KPIs and AI report assistant'],
        more: 'fleet',
    },
    {
        icon: <SoundOutlined />, title: 'Radio Voice Analyzer',
        text: 'Radio base station that tells you who is talking on your analog channels.',
        features: ['Identifies the caller on every PTT via ANI', 'Custom ANI device for radios without built-in ANI', 'Records and archives every transmission', 'Works with your existing analog radios'],
        more: 'radio',
    },
    {
        icon: <IdcardOutlined />, title: 'RFID & ID Readers',
        text: 'Rugged readers and tags for identifying people, equipment and materials in industrial environments.',
        features: ['UHF handheld readers with up to 20 m range', 'Desktop UHF / IC card readers over USB-C', 'Durable 13.56 MHz RFID tags up to +220 °C', 'Integrates with fleet management and third-party systems'],
        more: 'rfid',
    },
]

const FLEET = {
    url: 'https://link.mfs.mn/',
    features: [
        { icon: <EnvironmentOutlined />, title: 'Live tracking', text: 'Position, speed, heading and status of every truck, excavator, dozer, drill and light vehicle on a live mine map.' },
        { icon: <SyncOutlined />, title: 'Haul cycle monitoring', text: 'Automatic load, haul, dump and return cycle detection with queue and wait times at shovels and dumps.' },
        { icon: <DashboardOutlined />, title: 'Production & KPIs', text: 'Loads, tonnage, distance, utilisation and availability per machine, operator and shift.' },
        { icon: <ClockCircleOutlined />, title: 'Delays & downtime', text: 'Track standby, breakdown and maintenance states to find lost hours and improve availability.' },
        { icon: <AlertOutlined />, title: 'Safety alerts', text: 'Overspeed, geofence and restricted-zone alerts for supervisors and dispatchers in real time.' },
        { icon: <AimOutlined />, title: 'High-precision GNSS', text: 'RTK corrections for centimetre-level positioning, drill navigation and as-drilled capture.' },
        { icon: <DeploymentUnitOutlined />, title: '2D / 3D mine view', text: 'Interactive maps and 3D scenes showing equipment, coverage and terrain together.' },
        { icon: <FileTextOutlined />, title: 'Reports & AI assistant', text: 'Shift and production reports, plus an assistant that answers questions in Mongolian or English.' },
    ],
}

const RADIO = {
    steps: [
        { title: 'Press PTT', description: 'An operator keys their radio on the site channel.' },
        { title: 'ANI sent', description: 'The radio transmits its ANI ID — built in, or from the MFS ANI device we install.' },
        { title: 'Base station decodes', description: 'The MFS radio base station listens to the analog channel and decodes who is talking.' },
        { title: 'Logged & recorded', description: 'Each transmission is saved with caller, time and channel for playback and analysis.' },
    ],
    features: [
        { icon: <WifiOutlined />, title: 'Radio base station', text: 'Our own base station monitors analog radio channels around the clock.' },
        { icon: <IdcardOutlined />, title: 'Caller identification', text: 'Decodes ANI on every PTT, so you know exactly which radio and person is speaking.' },
        { icon: <ApiOutlined />, title: 'MFS ANI device', text: 'For radios that don\'t support ANI, we install a custom-built device that sends the ANI signal on each PTT.' },
        { icon: <AudioOutlined />, title: 'Recording & archive', text: 'Every transmission recorded and searchable by caller, channel and time.' },
        { icon: <BarChartOutlined />, title: 'Channel analytics', text: 'Airtime per user, busiest periods and channel load to improve radio discipline.' },
        { icon: <SafetyOutlined />, title: 'Incident review', text: 'Replay who said what and when, to support safety investigations and audits.' },
    ],
}

const RFID_TAGS = {
    common: [
        ['Chip', 'ICODE SLIX'], ['Memory', '1K bits'], ['Frequency', '13.56 MHz'], ['Protocol', 'ISO 15693'],
        ['Read range', '1–10 cm (depends on reader)'], ['Rewrite cycles', '100,000'], ['Data retention', '10 years'],
        ['Mounting', 'Embedded or sewn'], ['Surface', 'Non-metal objects'],
    ],
    series: [
        { name: 'MFS Tag PPS', material: 'PPS', sizes: ['15', '20', '25.5', '30', '50'], operating: '-25 °C ~ +220 °C', storage: '-30 °C ~ +250 °C' },
        { name: 'MFS Tag PPS-E', material: 'PPS + epoxy resin', sizes: ['13', '18', '26', '30', '35'], operating: '-20 °C ~ +180 °C', storage: '-20 °C ~ +200 °C' },
    ],
}

const RFID_HANDHELDS = {
    common: [
        ['Protocol', 'ISO 18000-6C (UHF)'], ['Frequency', '902–928 / 865–868 MHz'], ['OS', 'Android 10'],
        ['Processor', '8-core 64-bit, 2.0 GHz'], ['Display', '5.5" IPS, 720 × 1440'], ['Camera', '5 MP front, 13 MP rear (flash, AF)'],
        ['Positioning', 'GPS + BeiDou'], ['Network', '4G LTE / 3G / 2G'], ['Wi-Fi', '2.4 / 5 GHz, 802.11a/b/g/ac'],
        ['Interface', 'USB Type-C'], ['Protection', 'IP65'], ['Environment', 'Operating -10 ~ +50 °C, storage -20 ~ +70 °C'],
    ],
    models: [
        { name: 'MFS PDA7100', range: '0–20 m', chip: 'Impinj E710', rate: '≥ 1000 tags/s', memory: '4 + 64 GB', storage: '256 GB TF', bluetooth: '4.2', slots: 'SIM ×1, TF ×1, PSAM ×1', battery: '9000 mAh', weight: '650 g' },
        { name: 'MFS PDA3109', range: '0–15 m', chip: 'Impinj E710', rate: '≥ 1000 tags/s', memory: '4 + 64 GB', storage: '256 GB SD', bluetooth: '4.2', slots: 'SIM ×2, TF ×1', battery: '7200 mAh', weight: '620 g' },
        { name: 'MFS PDA3107', range: '0–10 m', chip: 'QM100', rate: '≥ 500 tags/s', memory: '4 + 64 GB', storage: '256 GB SD', bluetooth: '4.2', slots: 'SIM ×2, TF ×1', battery: '7200 mAh', weight: '620 g' },
        { name: 'MFS PDA7000', range: '0–5 m', chip: 'QM100', rate: '≥ 200 tags/s', memory: '2 + 16 GB (4 + 64 GB optional)', storage: '256 GB SD', bluetooth: '4.1', slots: 'SIM ×1, TF ×1', battery: '4800 mAh', weight: '255 g' },
    ],
}

const RFID_DESKTOP = {
    common: [['Interface', 'USB Type-C'], ['Output format', 'Configurable']],
    models: [
        { name: 'MFS UHF100U', antenna: 'PCB', range: '0–10 cm', cards: 'UHF read/write + IC read-only', protocol: 'ISO 18000-6C + ISO 14443A', frequency: '13.56 MHz, 902–928 MHz (customisable)', mode: 'Active', sdk: false },
        { name: 'MFS UHF100U-TC', antenna: 'Ceramic', range: '0–30 cm', cards: 'UHF read/write + IC read-only', protocol: 'ISO 18000-6C + ISO 14443A', frequency: '13.56 MHz, 902–928 MHz (customisable)', mode: 'Active', sdk: false },
        { name: 'MFS UHF100K', antenna: 'Ceramic', range: '0–50 cm', cards: 'UHF read/write', protocol: 'ISO 18000-6C', frequency: '902–928 MHz (customisable)', mode: 'Active + command', sdk: true },
    ],
}

const PARTNERSHIP = [
    { icon: <AppstoreOutlined />, title: 'Product partnership', text: 'Custom tiers for our fleet management, radio voice analyzer and RFID / ID reader products, sized to your operation.' },
    { icon: <CodeOutlined />, title: 'Custom development', text: 'Tailored hardware and software built around your workflows, integrations and site requirements.' },
    { icon: <SyncOutlined />, title: 'Consistent supply', text: 'Long-term supply agreements that keep devices, spares and support available when you need them.' },
]

const INQUIRIES = ['General inquiry', 'Partnership application', 'Fleet management system', 'Radio voice analyzer', 'RFID & ID readers', 'Custom development']

const STEPS = [
    { title: 'Collect', description: 'On-board GNSS receivers and sensors stream data from every machine.' },
    { title: 'Correct', description: 'RTK corrections sharpen positions to centimetre accuracy.' },
    { title: 'Sync', description: 'Edge-to-cloud replication keeps site and office in step, even on weak links.' },
    { title: 'Analyse', description: 'ETL pipelines turn raw events into geospatial insight.' },
    { title: 'Act', description: 'Dashboards, maps and AI reports drive decisions on shift.' },
]

const VALUES = [
    { icon: <SafetyOutlined />, title: 'Safety first', text: 'Better visibility of people and machines means safer operations.' },
    { icon: <ThunderboltOutlined />, title: 'Real-time', text: 'Decisions made on what is happening now, not last week.' },
    { icon: <TeamOutlined />, title: 'Built with operators', text: 'Designed alongside the crews who use it every shift.' },
    { icon: <GlobalOutlined />, title: 'Local expertise', text: 'Engineered for the conditions and needs of Mongolian mining.' },
]

const GlobalStyle = createGlobalStyle`

    #main {
        overflow-y: auto;
        overflow-x: hidden;
        scroll-behavior: smooth;
    }

    html, body { overflow-x: hidden; }

    /* Center the finished-step check icon inside its circle */
    .ant-steps-item-icon {
        display: inline-flex !important;
        align-items: center;
        justify-content: center;
    }
    .ant-steps-item-icon > .ant-steps-icon {
        display: inline-flex;
        top: 0 !important;
        line-height: 1 !important;
    }

    /* Thin scrollbars */
    *::-webkit-scrollbar        { width: 3px; height: 3px; }
    *::-webkit-scrollbar-track  { background: transparent; }
    *::-webkit-scrollbar-thumb  { background: #2a2d35; border-radius: 2px; }
    *::-webkit-scrollbar-thumb:hover { background: #3a3d45; }
    * { scrollbar-width: thin; scrollbar-color: #2a2d35 transparent; }

`

const Header = styled.header<{ $bg: string, $border: string }>`
    position: sticky;
    top: 0;
    z-index: 10;
    background: ${p => p.$bg};
    border-bottom: 1px solid ${p => p.$border};
    backdrop-filter: blur(8px);
`

const Inner = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;

    @media (max-width: 576px) { padding: 0 16px; }
`

const Bar = styled(Inner)`
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 64px;
    gap: 8px;

    @media (max-width: 576px) { height: 56px; }
`

const Logo = styled.div<{ $color: string }>`
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
    font-size: 18px;
    cursor: pointer;

    span.mark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border-radius: 8px;
        background: ${p => p.$color};
        color: #fff;
        font-size: 13px;
        letter-spacing: 1px;
        flex-shrink: 0;
    }

    @media (max-width: 576px) {
        gap: 8px;
        span.mark { width: 32px; height: 32px; font-size: 12px; }
        .ant-typography { font-size: 15px !important; }
    }
`

const Nav = styled.nav`
    display: flex;
    gap: 4px;

    @media (max-width: 1199px) { display: none; }
`

const Hero = styled.section<{ $from: string, $to: string }>`
    padding: 120px 0 100px;
    background: linear-gradient(135deg, ${p => p.$from} 0%, ${p => p.$to} 100%);
    color: #fff;

    h1.ant-typography { color: #fff; font-size: 52px; line-height: 1.15; margin-bottom: 20px; }
    div.ant-typography { color: rgba(255, 255, 255, 0.85); font-size: 18px; max-width: 640px; }

    @media (max-width: 768px) {
        padding: 72px 0 64px;
        h1.ant-typography { font-size: 36px; }
    }

    @media (max-width: 576px) {
        padding: 48px 0 40px;
        h1.ant-typography { font-size: 28px; margin-bottom: 16px; }
        div.ant-typography { font-size: 16px; }
    }
`

const Section = styled.section<{ $bg?: string }>`
    padding: 88px 0;
    background: ${p => p.$bg ?? 'transparent'};
    scroll-margin-top: 64px;

    @media (max-width: 768px) { padding: 56px 0; }
    @media (max-width: 576px) { padding: 40px 0; scroll-margin-top: 56px; }
`

const Icon = styled.div<{ $color: string, $bg: string }>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: 12px;
    font-size: 22px;
    color: ${p => p.$color};
    background: ${p => p.$bg};
    margin-bottom: 16px;
`

const Stat = styled.div`
    text-align: center;
    strong { display: block; font-size: 32px; line-height: 1.2; }

    @media (max-width: 576px) {
        strong { font-size: 24px; }
        .ant-typography { font-size: 13px; }
    }
`

const { useEffect, useState } = React

export default (cfg: any) => {

    const { token } = theme.useToken()
    const [notifApi, contextHolderNotification] = notification.useNotification()
    const [messageApi, contextHolderMessage] = message.useMessage()
    const [form] = Form.useForm()
    const [menuOpen, setMenuOpen] = useState(false)
    const screens = Grid.useBreakpoint()
    const isMobile = !screens.sm

    useEffect(() => {
        document.title = COMPANY.name
        // ubin's index.html template has no viewport meta, without it phones render at desktop width
        if (!document.querySelector('meta[name="viewport"]')) {
            const meta = document.createElement('meta')
            meta.name = 'viewport'
            meta.content = 'width=device-width, initial-scale=1'
            document.head.appendChild(meta)
        }
    }, [])

    const scrollTo = (id: string) => {
        setMenuOpen(false)
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }

    const applyPartnership = () => {
        form.setFieldValue('inquiry', 'Partnership application')
        scrollTo('contact')
    }

    const onSubmit = (values: any) => {
        const subject = encodeURIComponent(`${values.inquiry} — ${values.name}`)
        const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}${values.company ? `\n${values.company}` : ''}`)
        window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`
        notifApi.success({ message: 'Thank you!', description: 'Your email client has been opened to send the message.' })
        form.resetFields()
    }

    const SectionHead = ({ tag, title, text }: { tag: string, title: string, text?: string }) => <div style={{ textAlign: 'center', marginBottom: isMobile ? 32 : 56 }}>
        <Tag color={token.colorPrimary} style={{ marginBottom: 12 }}>{tag}</Tag>
        <Title level={2} style={{ marginTop: 0 }}>{title}</Title>
        {text ? <Paragraph type="secondary" style={{ maxWidth: 640, margin: '0 auto', fontSize: 16 }}>{text}</Paragraph> : null}
    </div>

    return <div style={{ minHeight: '100%', background: token.colorBgContainer }}>

        <GlobalStyle />

        <Header $bg={cfg.isDarkMode ? 'rgba(20,20,20,0.85)' : 'rgba(255,255,255,0.85)'} $border={token.colorBorderSecondary}>
            <Bar>
                <Logo $color={token.colorPrimary} onClick={() => document.getElementById('main')?.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <span className="mark">{COMPANY.short}</span>
                    <Text strong style={{ fontSize: 18 }}>{COMPANY.name}</Text>
                </Logo>
                <Space size={4}>
                    <Nav>{NAV.map(n => <Button key={n.id} type="text" onClick={() => scrollTo(n.id)}>{n.label}</Button>)}</Nav>
                    {cfg.setIsDarkMode ? <Button type="text" icon={cfg.isDarkMode ? <BulbOutlined /> : <BulbFilled />} onClick={() => cfg.setIsDarkMode((v: boolean) => !v)} /> : null}
                    {!screens.xl ? <Button type="text" icon={<MenuOutlined />} onClick={() => setMenuOpen(true)} /> : null}
                </Space>
            </Bar>
        </Header>

        <Drawer title={COMPANY.name} placement="right" width={280} open={menuOpen} onClose={() => setMenuOpen(false)} styles={{ body: { padding: 0 } }}>
            <Menu mode="inline" selectable={false} style={{ borderInlineEnd: 'none' }} items={NAV.map(n => ({ key: n.id, label: n.label }))} onClick={({ key }) => scrollTo(key)} />
            <div style={{ padding: 24 }}>
                <Button type="primary" block size="large" icon={<PhoneOutlined />} href={`tel:${COMPANY.tel}`}>{COMPANY.phone}</Button>
            </div>
        </Drawer>

        <Hero $from="#0b1f3a" $to={token.colorPrimary}>
            <Inner>
                <Title>{COMPANY.tagline}</Title>
                <Paragraph>
                    {COMPANY.name} builds fleet management systems, radio voice analyzers and industrial RFID / ID readers
                    for mining — custom hardware and software that bring every machine, every voice and every badge into one picture.
                </Paragraph>
                <Space size="middle" wrap direction={isMobile ? 'vertical' : 'horizontal'} style={{ marginTop: 24, width: isMobile ? '100%' : undefined }}>
                    <Button size="large" block={isMobile} type="primary" ghost style={{ color: '#fff', borderColor: '#fff' }} onClick={() => scrollTo('products')}>Explore products</Button>
                    <Button size="large" block={isMobile} onClick={applyPartnership}>Become a partner <ArrowRightOutlined /></Button>
                </Space>
                <Paragraph style={{ marginTop: 24, fontSize: 16 }}>
                    <PhoneOutlined /> Call us directly: <a href={`tel:${COMPANY.tel}`} style={{ color: '#fff', fontWeight: 600 }}>{COMPANY.phone}</a>
                </Paragraph>
            </Inner>
        </Hero>

        <Section $bg={token.colorFillQuaternary} style={{ padding: '48px 0' }}>
            <Inner>
                <Row gutter={isMobile ? [16, 16] : [24, 24]}>
                    {STATS.map(s => <Col key={s.label} xs={12} md={6}>
                        <Stat>
                            <strong style={{ color: token.colorPrimary }}>{s.value}</strong>
                            <Text type="secondary">{s.label}</Text>
                        </Stat>
                    </Col>)}
                </Row>
            </Inner>
        </Section>

        <Section id="products">
            <Inner>
                <SectionHead tag="Products" title="Our main products" text="Hardware and software designed for the realities of industrial and mining sites." />
                <Row gutter={isMobile ? [16, 16] : [24, 24]}>
                    {PRODUCTS.map(p => <Col key={p.title} xs={24} lg={8}>
                        <Card hoverable style={{ height: '100%' }}>
                            <Icon $color={token.colorPrimary} $bg={token.colorPrimaryBg}>{p.icon}</Icon>
                            <Title level={4} style={{ marginTop: 0 }}>{p.title}</Title>
                            <Paragraph type="secondary">{p.text}</Paragraph>
                            <Space direction="vertical" size={8}>
                                {p.features.map(f => <Space key={f} align="start"><CheckOutlined style={{ color: token.colorSuccess }} /><Text>{f}</Text></Space>)}
                            </Space>
                            {'more' in p ? <div style={{ marginTop: 16 }}><Button type="link" style={{ padding: 0 }} onClick={() => scrollTo(p.more)}>View specifications <ArrowRightOutlined /></Button></div> : null}
                        </Card>
                    </Col>)}
                </Row>
            </Inner>
        </Section>

        <Section id="fleet" $bg={token.colorFillQuaternary}>
            <Inner>
                <SectionHead tag="Fleet Management" title="MFS Link fleet management system" text="One platform to see, measure and improve every machine in your mine — live, from any browser." />
                <Row gutter={isMobile ? [16, 16] : [24, 24]}>
                    {FLEET.features.map(f => <Col key={f.title} xs={24} sm={12} lg={6}>
                        <Card size="small" style={{ height: '100%' }}>
                            <Icon $color={token.colorPrimary} $bg={token.colorPrimaryBg}>{f.icon}</Icon>
                            <Title level={5} style={{ marginTop: 0 }}>{f.title}</Title>
                            <Text type="secondary">{f.text}</Text>
                        </Card>
                    </Col>)}
                </Row>
                <div style={{ textAlign: 'center', marginTop: 40 }}>
                    <Button size="large" type="primary" block={isMobile} icon={<LinkOutlined />} href={FLEET.url} target="_blank" rel="noopener noreferrer">Open MFS Link</Button>
                </div>
            </Inner>
        </Section>

        <Section id="radio">
            <Inner>
                <SectionHead tag="Radio Voice Analyzer" title="Know who is on the radio" text="Our radio base station listens to your analog channels and identifies the caller on every push-to-talk — no need to replace your radios." />
                <Card style={{ marginBottom: isMobile ? 16 : 24 }}>
                    <Steps direction={screens.md ? 'horizontal' : 'vertical'} current={RADIO.steps.length} items={RADIO.steps} />
                </Card>
                <Row gutter={isMobile ? [16, 16] : [24, 24]}>
                    {RADIO.features.map(f => <Col key={f.title} xs={24} sm={12} lg={8}>
                        <Card size="small" style={{ height: '100%' }}>
                            <Icon $color={token.colorPrimary} $bg={token.colorPrimaryBg}>{f.icon}</Icon>
                            <Title level={5} style={{ marginTop: 0 }}>{f.title}</Title>
                            <Text type="secondary">{f.text}</Text>
                        </Card>
                    </Col>)}
                </Row>
            </Inner>
        </Section>

        <Section id="rfid" $bg={token.colorFillQuaternary}>
            <Inner>
                <SectionHead tag="RFID Hardware" title="MFS RFID readers and tags" text="Handheld and desktop readers plus durable tags, ready to deploy or customise for your site." />
                <Tabs centered size={isMobile ? 'middle' : 'large'} items={[
                    {
                        key: 'handheld', label: 'Handheld Readers', children: <>
                            <Row gutter={isMobile ? [16, 16] : [24, 24]}>
                                {RFID_HANDHELDS.models.map(m => <Col key={m.name} xs={24} sm={12} xl={6}>
                                    <Card title={m.name} extra={<Tag color={token.colorPrimary}>{m.range}</Tag>} size="small" style={{ height: '100%' }}>
                                        <Descriptions column={1} size="small" items={[
                                            ['RF chip', m.chip], ['Peak read', m.rate], ['Memory', m.memory], ['Expansion', m.storage],
                                            ['Bluetooth', m.bluetooth], ['Slots', m.slots], ['Battery', m.battery], ['Weight', m.weight],
                                        ].map(([label, children]) => ({ key: label, label, children }))} />
                                    </Card>
                                </Col>)}
                            </Row>
                            <Card size="small" title="Common to all handheld models" style={{ marginTop: 24 }}>
                                <Descriptions column={{ xs: 1, sm: 2, lg: 3 }} size="small" items={RFID_HANDHELDS.common.map(([label, children]) => ({ key: label, label, children }))} />
                            </Card>
                        </>,
                    },
                    {
                        key: 'desktop', label: 'Desktop Readers', children: <>
                            <Row gutter={isMobile ? [16, 16] : [24, 24]}>
                                {RFID_DESKTOP.models.map(m => <Col key={m.name} xs={24} md={8}>
                                    <Card title={m.name} extra={<Tag color={token.colorPrimary}>{m.range}</Tag>} size="small" style={{ height: '100%' }}>
                                        <Descriptions column={1} size="small" items={[
                                            ['Antenna', m.antenna], ['Card types', m.cards], ['Protocol', m.protocol], ['Frequency', m.frequency],
                                            ['Work mode', m.mode], ['SDK / secondary dev.', m.sdk ? 'Supported' : '—'],
                                        ].map(([label, children]) => ({ key: label, label, children }))} />
                                    </Card>
                                </Col>)}
                            </Row>
                            <Card size="small" title="Common to all desktop models" style={{ marginTop: 24 }}>
                                <Descriptions column={{ xs: 1, sm: 2 }} size="small" items={RFID_DESKTOP.common.map(([label, children]) => ({ key: label, label, children }))} />
                            </Card>
                        </>,
                    },
                    {
                        key: 'tags', label: 'RFID Tags', children: <>
                            <Row gutter={isMobile ? [16, 16] : [24, 24]}>
                                {RFID_TAGS.series.map(s => <Col key={s.name} xs={24} md={12}>
                                    <Card title={s.name} size="small" style={{ height: '100%' }}>
                                        <Space wrap style={{ marginBottom: 12 }}>{s.sizes.map(d => <Tag key={d}>Ø {d} mm</Tag>)}</Space>
                                        <Descriptions column={1} size="small" items={[
                                            ['Material', s.material], ['Operating temp.', s.operating], ['Storage temp.', s.storage],
                                        ].map(([label, children]) => ({ key: label, label, children }))} />
                                    </Card>
                                </Col>)}
                            </Row>
                            <Card size="small" title="Common to all tag series" style={{ marginTop: 24 }}>
                                <Descriptions column={{ xs: 1, sm: 2, lg: 3 }} size="small" items={RFID_TAGS.common.map(([label, children]) => ({ key: label, label, children }))} />
                            </Card>
                        </>,
                    },
                ]} />
                <Paragraph type="secondary" style={{ textAlign: 'center', marginTop: 24, fontSize: 12 }}>
                    Read ranges are lab-tested values and vary with reader, tag and environment.
                </Paragraph>
            </Inner>
        </Section>

        <Section id="partnership">
            <Inner>
                <SectionHead tag="Partnership" title="Partner with us" text="Companies can apply for partnership with custom tiers for our products, custom development and consistent long-term supply." />
                <Row gutter={isMobile ? [16, 16] : [24, 24]}>
                    {PARTNERSHIP.map(p => <Col key={p.title} xs={24} md={8}>
                        <Card style={{ height: '100%', textAlign: 'center' }}>
                            <Icon $color={token.colorPrimary} $bg={token.colorPrimaryBg}>{p.icon}</Icon>
                            <Title level={4} style={{ marginTop: 0 }}>{p.title}</Title>
                            <Paragraph type="secondary" style={{ marginBottom: 0 }}>{p.text}</Paragraph>
                        </Card>
                    </Col>)}
                </Row>
                <div style={{ textAlign: 'center', marginTop: 40 }}>
                    <Space size="middle" wrap direction={isMobile ? 'vertical' : 'horizontal'} style={{ justifyContent: 'center', width: isMobile ? '100%' : undefined }}>
                        <Button size="large" block={isMobile} type="primary" onClick={applyPartnership}>Apply for partnership <ArrowRightOutlined /></Button>
                        <Button size="large" block={isMobile} icon={<PhoneOutlined />} href={`tel:${COMPANY.tel}`}>{COMPANY.phone}</Button>
                    </Space>
                </div>
            </Inner>
        </Section>

        <Section id="technology" $bg={token.colorFillQuaternary}>
            <Inner>
                <SectionHead tag="Technology" title="From sensor to decision" text="Our platform runs at the edge and in the cloud, so data keeps flowing wherever your equipment is." />
                <Steps direction="vertical" responsive current={STEPS.length} items={STEPS} style={{ maxWidth: 720, margin: '0 auto' }} />
            </Inner>
        </Section>

        <Section id="about">
            <Inner>
                <Row gutter={isMobile ? [16, 32] : [48, 48]} align="middle">
                    <Col xs={24} lg={10}>
                        <Tag color={token.colorPrimary} style={{ marginBottom: 12 }}>About us</Tag>
                        <Title level={2} style={{ marginTop: 0 }}>Fusing mining expertise with modern software</Title>
                        <Paragraph type="secondary" style={{ fontSize: 16 }}>
                            {COMPANY.name} is a technology company focused on digitalising mining operations.
                            We design our own devices and software — from fleet management to radio voice analysis and
                            industrial RFID / ID readers — to give operators a clear, live picture of their site.
                        </Paragraph>
                        <Paragraph type="secondary" style={{ fontSize: 16 }}>
                            Our mission is to make mines safer, more productive and more transparent — one connected machine at a time.
                        </Paragraph>
                    </Col>
                    <Col xs={24} lg={14}>
                        <Row gutter={[16, 16]}>
                            {VALUES.map(v => <Col key={v.title} xs={24} sm={12}>
                                <Card size="small" style={{ height: '100%' }}>
                                    <Icon $color={token.colorPrimary} $bg={token.colorPrimaryBg}>{v.icon}</Icon>
                                    <Title level={5} style={{ marginTop: 0 }}>{v.title}</Title>
                                    <Text type="secondary">{v.text}</Text>
                                </Card>
                            </Col>)}
                        </Row>
                    </Col>
                </Row>
            </Inner>
        </Section>

        <Section id="contact" $bg={token.colorFillQuaternary}>
            <Inner>
                <SectionHead tag="Contact" title="Let's talk about your operation" text="Ask about a product, apply for partnership, or call us directly." />
                <Row gutter={isMobile ? [16, 32] : [48, 32]}>
                    <Col xs={24} md={10}>
                        <Space direction="vertical" size="large">
                            <div>
                                <Text type="secondary">Call us directly</Text>
                                <Title level={3} style={{ margin: '4px 0 0' }}><PhoneOutlined style={{ color: token.colorPrimary }} /> <a href={`tel:${COMPANY.tel}`}>{COMPANY.phone}</a></Title>
                            </div>
                            <Space><MailOutlined style={{ color: token.colorPrimary }} /><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></Space>
                            <Space><EnvironmentOutlined style={{ color: token.colorPrimary }} /><Text>{COMPANY.address}</Text></Space>
                        </Space>
                    </Col>
                    <Col xs={24} md={14}>
                        <Card>
                            <Form form={form} layout="vertical" initialValues={{ inquiry: INQUIRIES[0] }} onFinish={onSubmit} onFinishFailed={() => messageApi.warning('Please fill in the required fields')}>
                                <Form.Item name="inquiry" label="Inquiry type"><Select options={INQUIRIES.map(i => ({ value: i, label: i }))} /></Form.Item>
                                <Row gutter={16}>
                                    <Col xs={24} sm={12}><Form.Item name="name" label="Name" rules={[{ required: true }]}><Input /></Form.Item></Col>
                                    <Col xs={24} sm={12}><Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}><Input /></Form.Item></Col>
                                </Row>
                                <Form.Item name="company" label="Company"><Input /></Form.Item>
                                <Form.Item name="message" label="Message" rules={[{ required: true }]}><Input.TextArea rows={4} /></Form.Item>
                                <Button type="primary" htmlType="submit" block>Send message</Button>
                            </Form>
                        </Card>
                    </Col>
                </Row>
            </Inner>
        </Section>

        <footer style={{ padding: '32px 0', borderTop: `1px solid ${token.colorBorderSecondary}` }}>
            <Inner style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                <Text type="secondary">© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</Text>
                <Space wrap split={<Divider type="vertical" />}>
                    {NAV.map(n => <a key={n.id} onClick={() => scrollTo(n.id)}>{n.label}</a>)}
                </Space>
            </Inner>
        </footer>

        {contextHolderNotification}
        {contextHolderMessage}

    </div>

}
