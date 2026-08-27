import { createRouter, createWebHistory } from "vue-router"

import CapacitacaoView from "../components/Capacitacao/CapacitacaoView.vue"
import ComoAcolherView from "../components/ComoAcolher/ComoAcolherView.vue"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: "/",
      redirect: "/como-acolher",
    },

    {
      path: "/como-acolher",
      name: "como-acolher",
      component: ComoAcolherView,
    },

    {
      path: "/capacitacao",
      name: "capacitacao",
      component: CapacitacaoView,
    },
  ],
})

export default router