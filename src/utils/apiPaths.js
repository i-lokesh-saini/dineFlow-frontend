export const BASE_URL = import.meta.env.VITE_BASE_URL;

export const API_PATHS = {
    Auth: {
        LOGIN: "/auth/login",
        SIGNUP: "/auth/signup",
    },
    Admin: {
        MENU: {
            ADD_MENU: "/admin/menu/add",
            GET_MENU: "/admin/menu/get",
            UPDATE_MENU: (menuid) => `/admin/menu/update/${menuid}`,
            DELETE_MENU: (menuid) => `/admin/menu/delete/${menuid}`,
        },

    },
    Kitchen: {
        ORDER: {
            GET_ORDER: "/kitchen/order/get",
            UPDATE_ORDER: (orderid) => `/kitchen/order/update/${orderid}`,
            DELETE_ORDER: (orderid) => `/kitchen/order/delete/${orderid}`,
        },
    },
    Customer: {
        MENU: {
            GET_MENU: "/customer/menu/get",
        },
        ORDER: {
            ADD_ORDER: "/customer/order/add",
            GET_ORDER: "/customer/order/get",
            UPDATE_ORDER: (orderid) => `/customer/order/update/${orderid}`,
        }
    },
    Cashier: {

    }
}