import { createRouter, createWebHashHistory } from "vue-router";

import AccueilPage from "../views/AccueilPage.vue";

//définir les routes

const roads = [
    {
        path: "/",
        name: "AccueilPage",
        component: AccueilPage
    }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes: roads
})


export default router
