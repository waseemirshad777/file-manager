import { createI18n } from 'vue-i18n'
import en from '../../locales/en.json'
import fr from '../../locales/fr.json'

export function setupI18n(app) {
    const i18n = createI18n({
        legacy: false,
        locale: 'en',
        fallbackLocale: 'en',
        messages: {
            en,
            fr,
        },
        globalInjection: true,
    })

    app.use(i18n)
    return i18n
}

export default setupI18n


