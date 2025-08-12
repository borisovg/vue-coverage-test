import { createRouter, createWebHistory } from "vue-router";
import PageOne from "./views/PageOne.vue";
import PageTwo from "./views/PageTwo.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: "/page-one",
    },
    {
      path: "/page-one",
      name: "PageOne",
      component: PageOne,
    },
    {
      path: "/page-two",
      name: "PageTwo",
      component: PageTwo,
    },
  ],
});

export default router;
