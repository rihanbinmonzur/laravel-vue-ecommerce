import { components } from "reka-ui/constant";
import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "../views/Dashboard.vue";
import Login from "../views/Login.vue";
import RequestPassword from "../views/RequestPassword.vue";
import ResetPassword from "../views/ResetPassword.vue";
import AppLayout from "../components/AppLayout.vue";
import { Children } from "react";
import Products from "../views/Products.vue";


const routes = [ 

    {
        path: '/app',
        name: 'app',
        component: AppLayout,
        children: [
          {
        path: 'dashboard',
        name:'app.dashboard',
        component: Dashboard
    },
          {
        path: 'products',
        name:'app.products',
        component: Products
    },
        ]
    },
    
    {
        path: '/login',
        name:'login',
        component: Login
    },
    {
        path: '/request-password',
        name:'requestPassword',
        component: RequestPassword ,
        meta: {
            requiresGuest: true
        }
    },
    {
        path: '/reset-password/:token',
        name:'resetPassword',
        component: ResetPassword 
    },
    {
        path: '/:pathMatch(.*)',
        name:'notfound',
        component: NotFound, 
    },
];

const router = createRouter ( {  
    history: createWebHistory(),
    routes,
})

export default router;
