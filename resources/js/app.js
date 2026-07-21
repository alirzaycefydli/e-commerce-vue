import '../css/app.css'

import {createApp, h, nextTick} from 'vue'
import {createInertiaApp, router} from '@inertiajs/vue3'
import { createPinia } from 'pinia'
import Layout from './Layouts/Layout.vue'
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers'
import {Link} from "@inertiajs/vue3";
import AppLink from "./Components/UI/AppLink.vue";
import {ZiggyVue} from '../../vendor/tightenco/ziggy'

const pinia = createPinia()

const refreshAos = () => {
    window.requestAnimationFrame(() => {
        if (window.AOS?.refreshHard) {
            window.AOS.refreshHard()
            return
        }

        if (window.AOS?.refresh) {
            window.AOS.refresh()
        }
    })
}

createInertiaApp({
    resolve: (name) => resolvePageComponent(
        `./Pages/${name}.vue`,
        import.meta.glob('./Pages/**/*.vue'),
    ).then((page) => {
        page.default.layout ??= Layout
        return page
    }),
    setup({el, App, props, plugin}) {
        const app = createApp({render: () => h(App, props)})
            .use(plugin)
            .use(pinia)
            .use(ZiggyVue)
            .component('Link', Link)
            .component('AppLink', AppLink)
            .mount(el)

        nextTick(refreshAos)
        router.on('navigate', () => {
            nextTick(refreshAos)
        })

        return app
    },
}).then(() => {})
