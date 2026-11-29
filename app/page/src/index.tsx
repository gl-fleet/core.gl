import { React, Render } from 'uweb'

import Main from './main'

Render((args: any) => {

    React.useMemo(() => { }, [])

    return <Main isDarkMode={args.isDarkMode} setIsDarkMode={args.setIsDarkMode} />

}, null, { maxWidth: '100%' })