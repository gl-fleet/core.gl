import { React, Row, Col, Card, Button, Typography, Steps, Tag, Form, Input, Select, Divider, Space, Drawer, Menu, Grid, theme, notification, message } from 'uweb'
import {
    MenuOutlined, CarOutlined, SoundOutlined, IdcardOutlined, AppstoreOutlined, CodeOutlined, SyncOutlined, CheckOutlined,
    SafetyOutlined, TeamOutlined, ThunderboltOutlined, GlobalOutlined, MailOutlined, PhoneOutlined,
    EnvironmentOutlined, BulbOutlined, BulbFilled, ArrowRightOutlined,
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
    { id: 'partnership', label: 'Partnership' },
    { id: 'technology', label: 'Technology' },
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
        text: 'Real-time visibility and control of every machine on site.',
        features: ['Live tracking of trucks, excavators, dozers and drills', 'Centimetre-level RTK GNSS positioning', 'Drill navigation and as-drilled capture', '2D / 3D mine maps and production analytics', 'Bilingual (MN / EN) AI report assistant'],
    },
    {
        icon: <SoundOutlined />, title: 'Radio Voice Analyzer',
        text: 'Custom device and software that turns site radio traffic into usable data.',
        features: ['Purpose-built recording and analysis device', 'Capture and archive of radio communications', 'Voice analysis software for review and reporting', 'Supports safety audits and incident investigation'],
    },
    {
        icon: <IdcardOutlined />, title: 'RFID & ID Readers',
        text: 'Rugged readers for identifying people, equipment and materials in industrial environments.',
        features: ['Industrial-grade RFID and ID card readers', 'Personnel and equipment identification', 'Access control and attendance tracking', 'Integrates with fleet management and third-party systems'],
    },
]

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

    @media (max-width: 991px) { display: none; }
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
                    {!screens.lg ? <Button type="text" icon={<MenuOutlined />} onClick={() => setMenuOpen(true)} /> : null}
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
                        </Card>
                    </Col>)}
                </Row>
            </Inner>
        </Section>

        <Section id="partnership" $bg={token.colorFillQuaternary}>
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

        <Section id="technology">
            <Inner>
                <SectionHead tag="Technology" title="From sensor to decision" text="Our platform runs at the edge and in the cloud, so data keeps flowing wherever your equipment is." />
                <Steps direction="vertical" responsive current={STEPS.length} items={STEPS} style={{ maxWidth: 720, margin: '0 auto' }} />
            </Inner>
        </Section>

        <Section id="about" $bg={token.colorFillQuaternary}>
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

        <Section id="contact">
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
