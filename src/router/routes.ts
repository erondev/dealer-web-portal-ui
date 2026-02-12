import type { RouteRecordRaw } from "vue-router";

export const allRoutes: RouteRecordRaw[] = [
  {
    path: "/",
    meta: {
      label: "Dashboards",
      key: "dashboards",
      isTitle: true,
      icon: "ti ti-dashboard",
    },
    children: [
      {
        path: "",
        name: "sales.orders",
        meta: {
          label: "SALES ORDERS",
          icon: "ti ti-report-money",
          parentKey: "dashboards",
          requiresAuth: true,
          permissions: ["orders"],
        },
        component: () =>
          import("@/views/dashboards/sales-wbs/sales-orders.vue"),
      },
      /* {
                path: 'sales/quote',
                name: 'sales.quote',
                meta: {
                    label: 'SALES IMPORT',
                    icon: 'ti ti-hourglass-high',
                    parentKey: 'dashboards',
                    requiresAuth: true,
                },
                component: () => import('@/views/dashboards/clinic/index.vue'),
            },*/
      /*{
                path: 'dashboards/e-wallet',
                name: 'dashboards.e-wallet',
                meta: {
                    label: 'eWallet',
                    icon: 'ti ti-wallet',
                    parentKey: 'dashboards',
                    tooltip: {
                        variant: 'danger',
                        icon: 'ti ti-info-triangle',
                        text: 'Your wallet balance is <b>low!</b>'
                    },
                    requiresAuth: true,
                },
                component: () => import('@/views/dashboards/e-wallet/index.vue'),
            },*/
    ],
  },

  {
    path: "/configuration/",
    meta: {
      label: "Configuration ",
      key: "config",
      isTitle: true,
      icon: "ti ti-apps",
    },
    children: [
      {
        path: "/products/",
        meta: {
          label: "Products",
          icon: "ti ti-building-store",
          key: "products",
          requiresAuth: true,
          permissions: ["products"],
        },
        children: [
          {
            path: "prices",
            name: "products.prices",
            meta: {
              label: "Prices",
              parentKey: "products",
              requiresAuth: true,
              permissions: ["products.prices"],
            },
            component: () => import("@/views/products/prices.vue"),
          },
          {
            path: "images",
            name: "products.images",
            meta: {
              label: "Images",
              parentKey: "products",
              requiresAuth: true,
              permissions: ["products.images"],
            },
            component: () => import("@/views/products/images.vue"),
          },
        ],
      },
      {
        path: "/settings/",
        meta: {
          label: "Settings",
          icon: "ti ti-settings-cog",
          key: "settings",
          requiresAuth: true,
          permissions: ["settings"],
        },
        children: [
          {
            path: "users",
            name: "settings.users",
            meta: {
              label: "Users",
              parentKey: "settings",
              requiresAuth: true,
              permissions: ["users"],
            },
            component: () => import("@/views/setting/users.vue"),
          },
          {
            path: "roles",
            name: "settings.roles",
            meta: {
              label: "Roles",
              parentKey: "settings",
              requiresAuth: true,
              permissions: ["roles"],
            },
            component: () => import("@/views/setting/roles.vue"),
          },
          {
            path: "permissions",
            name: "settings.permissions",
            meta: {
              label: "Permissions",
              parentKey: "settings",
              requiresAuth: true,
              permissions: ["permissions"],
            },
            component: () => import("@/views/setting/permissions.vue"),
          },
          {
            path: "system-logs",
            name: "settings.system-logs",
            meta: {
              label: "System Logs",
              parentKey: "settings",
              requiresAuth: true,
              permissions: ["logs"],
            },
            component: () => import("@/views/setting/systemLogs.vue"),
          },
        ],
      },
    ],
  },
  {
    path: "/auth/",

    children: [
      {
        path: "login",
        name: "auth.login",
        meta: {
          label: "Login",
          parentKey: "auth",
        },
        component: () => import("@/views/auth/login.vue"),
      },
      {
        path: "register",
        name: "auth.register",
        meta: {
          label: "Register",
          parentKey: "auth",
        },
        component: () => import("@/views/auth/register.vue"),
      },
      {
        path: "logout",
        name: "auth.logout",
        meta: {
          label: "Logout",
          parentKey: "auth",
        },
        component: () => import("@/views/auth/logout.vue"),
      },
      {
        path: "recover-password",
        name: "auth.recover-password",
        meta: {
          label: "Recover Password",
          parentKey: "auth",
        },
        component: () => import("@/views/auth/recover-password.vue"),
      },
      {
        path: "create-password",
        name: "auth.create-password",
        meta: {
          label: "Create Password",
          parentKey: "auth",
        },
        component: () => import("@/views/auth/create-password.vue"),
      },
      {
        path: "lock-screen",
        name: "auth.lock-screen",
        meta: {
          label: "Lock Screen",
          parentKey: "auth",
        },
        component: () => import("@/views/auth/lock-screen.vue"),
      },
      {
        path: "confirm-mail",
        name: "auth.confirm-mail",
        meta: {
          label: "Confirm Mail",
          parentKey: "auth",
        },
        component: () => import("@/views/auth/confirm-mail.vue"),
      },
      {
        path: "login-pin",
        name: "auth.login-pin",
        meta: {
          label: "Login with PIN",
          parentKey: "auth",
        },
        component: () => import("@/views/auth/login-pin.vue"),
      },
      {
        path: "2fa",
        name: "auth.2fa",
        meta: {
          label: "2FA",
          parentKey: "auth",
        },
        component: () => import("@/views/auth/2fa.vue"),
      },
      {
        path: "account-deactivation",
        name: "auth.account-deactivation",
        meta: {
          label: "Account Deactivation",
          parentKey: "auth",
        },
        component: () => import("@/views/auth/account-deactivation.vue"),
      },
    ],
  },
  {
    path: "/error/",

    children: [
      {
        path: "400",
        name: "error.400",
        meta: {
          label: "400 Bad Request",
          parentKey: "error",
        },
        component: () => import("@/views/error/400.vue"),
      },
      {
        path: "401",
        name: "error.401",
        meta: {
          label: "401 Unauthorized",
          parentKey: "error",
        },
        component: () => import("@/views/error/401.vue"),
      },
      {
        path: "403",
        name: "error.403",
        meta: {
          label: "403 Forbidden",
          parentKey: "error",
        },
        component: () => import("@/views/error/403.vue"),
      },
      {
        path: "404",
        name: "error.404",
        meta: {
          label: "404 Not Found",
          parentKey: "error",
        },
        component: () => import("@/views/error/404.vue"),
      },
      {
        path: "408",
        name: "error.408",
        meta: {
          label: "408 Request Timeout",
          parentKey: "error",
        },
        component: () => import("@/views/error/408.vue"),
      },
      {
        path: "500",
        name: "error.500",
        meta: {
          label: "500 Internal Server",
          parentKey: "error",
        },
        component: () => import("@/views/error/500.vue"),
      },
      {
        path: "501",
        name: "error.501",
        meta: {
          label: "501 Not Implemented",
          parentKey: "error",
        },
        component: () => import("@/views/error/501.vue"),
      },
      {
        path: "502",
        name: "error.502",
        meta: {
          label: "502 Service Overloaded",
          parentKey: "error",
        },
        component: () => import("@/views/error/502.vue"),
      },
      {
        path: "503",
        name: "error.503",
        meta: {
          label: "503 Service Unavailable",
          parentKey: "error",
        },
        component: () => import("@/views/error/503.vue"),
      },
      {
        path: "404-alt",
        name: "error.404-alt",
        meta: {
          label: "Error 404 Alt",
          parentKey: "error",
        },
        component: () => import("@/views/error/404-alt.vue"),
      },
    ],
  },
  /*{
        path: '/apps/',
        meta: {
            label: 'Apps',
            key: 'apps',
            isTitle: true,
            icon: 'ti ti-apps'
        },
        children: [
            {
                path: 'chat',
                name: 'apps.chat',
                meta: {
                    label: 'Chat',
                    icon: 'ti ti-message',
                    parentKey: 'apps',
                    requiresAuth: true,
                },
                component: () => import('@/views/apps/chat/index.vue'),
            },
            {
                path: 'calendar',
                name: 'apps.calendar',
                meta: {
                    label: 'Calendar',
                    icon: 'ti ti-calendar',
                    parentKey: 'apps',
                    requiresAuth: true,
                },
                component: () => import('@/views/apps/calendar/index.vue'),
            },
            {
                path: 'email',
                name: 'apps.email',
                meta: {
                    label: 'Email',
                    icon: 'ti ti-inbox',
                    parentKey: 'apps',
                    requiresAuth: true,
                },
                component: () => import('@/views/apps/email/index.vue'),
            },
            {
                path: 'file-manager',
                name: 'apps.file-manager',
                meta: {
                    label: 'File Manager',
                    icon: 'ti ti-folder',
                    parentKey: 'apps',
                    requiresAuth: true,
                },
                component: () => import('@/views/apps/file-manager/index.vue'),
            },
            {
                path: '/hospital/',
                meta: {
                    label: 'Hospital',
                    icon: 'ti ti-medical-cross',
                    key: 'hospital',
                },
                children: [
                    {
                        path: 'doctors',
                        name: 'hospital.doctors',
                        meta: {
                            label: 'Doctors',
                            parentKey: 'hospital',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/hospital/doctors/index.vue'),
                    },
                    {
                        path: 'doctors/details',
                        name: 'hospital.doctors-details',
                        meta: {
                            label: 'Doctors Details',
                            parentKey: 'hospital',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/hospital/doctors/details/index.vue'),
                    },
                    {
                        path: 'doctors/add',
                        name: 'hospital.doctors-add',
                        meta: {
                            label: 'Add Doctors',
                            parentKey: 'hospital',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/hospital/doctors/add/index.vue'),
                    },
                    {
                        path: 'patients',
                        name: 'hospital.patients',
                        meta: {
                            label: 'Patients',
                            parentKey: 'hospital',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/hospital/patients/index.vue'),
                    },
                    {
                        path: 'patients/details',
                        name: 'hospital.patients-details',
                        meta: {
                            label: 'Patients Details',
                            parentKey: 'hospital',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/hospital/patients/details/index.vue'),
                    },
                    {
                        path: 'patients/add',
                        name: 'hospital.patients-add',
                        meta: {
                            label: 'Add Patients',
                            parentKey: 'hospital',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/hospital/patients/add/index.vue'),
                    },
                    {
                        path: 'appointments',
                        name: 'hospital.appointments',
                        meta: {
                            label: 'Appointments',
                            parentKey: 'hospital',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/hospital/appointments/index.vue'),
                    },
                    {
                        path: 'payments',
                        name: 'hospital.payments',
                        meta: {
                            label: 'Payments',
                            parentKey: 'hospital',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/hospital/payments/index.vue'),
                    },
                    {
                        path: 'departments',
                        name: 'hospital.departments',
                        meta: {
                            label: 'Departments',
                            parentKey: 'hospital',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/hospital/departments/index.vue'),
                    },
                    {
                        path: 'reviews',
                        name: 'hospital.reviews',
                        meta: {
                            label: 'Reviews',
                            parentKey: 'hospital',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/hospital/reviews/index.vue'),
                    },
                    {
                        path: 'contacts',
                        name: 'hospital.contacts',
                        meta: {
                            label: 'Hospital Contacts',
                            parentKey: 'hospital',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/hospital/contacts/index.vue'),
                    },
                    {
                        path: 'staffs',
                        name: 'hospital.staffs',
                        meta: {
                            label: 'Staffs',
                            parentKey: 'hospital',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/hospital/staffs/index.vue'),
                    },
                ]
            },
            {
                path: '/ecommerce/',
                meta: {
                    label: 'Ecommerce',
                    icon: 'ti ti-basket',
                    key: 'ecommerce',
                },
                children: [
                    {
                        path: 'products',
                        name: 'ecommerce.products',
                        meta: {
                            label: 'Products',
                            parentKey: 'ecommerce',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/e-commerce/products/index.vue'),
                    },
                    {
                        path: 'products-grid',
                        name: 'ecommerce.products-grid',
                        meta: {
                            label: 'Products Grid',
                            parentKey: 'ecommerce',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/e-commerce/products-grid/index.vue'),
                    },
                    {
                        path: 'products/details',
                        name: 'ecommerce.products-details',
                        meta: {
                            label: 'Product Details',
                            parentKey: 'ecommerce',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/e-commerce/products/details/index.vue'),
                    },
                    {
                        path: 'products/add',
                        name: 'ecommerce.products-add',
                        meta: {
                            label: 'Add Product',
                            parentKey: 'ecommerce',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/e-commerce/products/add/index.vue'),
                    },
                    {
                        path: 'categories',
                        name: 'ecommerce.categories',
                        meta: {
                            label: 'Categories',
                            parentKey: 'ecommerce',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/e-commerce/categories/index.vue'),
                    },
                    {
                        path: 'orders',
                        name: 'ecommerce.orders',
                        meta: {
                            label: 'Orders',
                            parentKey: 'ecommerce',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/e-commerce/orders/index.vue'),
                    },
                    {
                        path: 'orders/details',
                        name: 'ecommerce.orders-details',
                        meta: {
                            label: 'Orders Details',
                            parentKey: 'ecommerce',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/e-commerce/orders/details/index.vue'),
                    },
                    {
                        path: 'customers',
                        name: 'ecommerce.customers',
                        meta: {
                            label: 'Customers',
                            parentKey: 'ecommerce',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/e-commerce/customers/index.vue'),
                    },
                    {
                        path: 'sellers',
                        name: 'ecommerce.sellers',
                        meta: {
                            label: 'Sellers',
                            parentKey: 'ecommerce',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/e-commerce/sellers/index.vue'),
                    },
                ]
            },
            {
                path: '/invoices/',
                meta: {
                    label: 'Invoice',
                    icon: 'ti ti-file-invoice',
                    key: 'invoice',
                },
                children: [
                    {
                        path: '',
                        name: 'invoices.index',
                        meta: {
                            label: 'Invoices',
                            parentKey: 'invoice',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/invoice/index.vue'),
                    },
                    {
                        path: 'details',
                        name: 'invoices.details',
                        meta: {
                            label: 'Invoice Details',
                            parentKey: 'invoice',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/invoice/details/index.vue'),
                    },
                    {
                        path: 'add',
                        name: 'invoices.add',
                        meta: {
                            label: 'Add Invoice',
                            parentKey: 'invoice',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/apps/invoice/add/index.vue'),
                    },
                ]
            }
        ],
    },
    {
        path: '/pages/',
        meta: {
            label: 'Pages',
            key: 'pages',
            isTitle: true,
            icon: 'ti ti-file-description'
        },
        children: [
            {
                path: '',
                meta: {
                    key: 'pages',
                    label: 'Pages',
                    icon: 'ti ti-files',
                },
                children: [
                    {
                        path: 'starter',
                        name: 'pages.starter',
                        meta: {
                            label: 'Starter Page',
                            parentKey: 'pages',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/pages/starter.vue'),
                    },
                    {
                        path: 'faqs',
                        name: 'pages.faqs',
                        meta: {
                            label: 'FAQs',
                            parentKey: 'pages',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/pages/faqs/index.vue'),
                    },
                    {
                        path: 'maintenance',
                        name: 'pages.maintenance',
                        meta: {
                            label: 'Maintenance',
                            parentKey: 'pages',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/pages/maintenance.vue'),
                    },
                    {
                        path: 'timeline',
                        name: 'pages.timeline',
                        meta: {
                            label: 'Timeline',
                            parentKey: 'pages',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/pages/timeline.vue'),
                    },
                    {
                        path: 'coming-soon',
                        name: 'pages.coming-soon',
                        meta: {
                            label: 'Coming Soon',
                            parentKey: 'pages',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/pages/coming-soon.vue'),
                    },
                    {
                        path: 'terms-conditions',
                        name: 'pages.terms-conditions',
                        meta: {
                            label: 'Terms & Conditions',
                            parentKey: 'pages',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/pages/terms-conditions.vue'),
                    },
                ]
            },
            {
                path: '/pricing/',
                meta: {
                    key: 'pricing',
                    label: 'Pricing',
                    icon: 'ti ti-receipt-2',
                },
                children: [
                    {
                        path: '1',
                        name: 'pricing.pricing-1',
                        meta: {
                            label: 'Pricing One',
                            parentKey: 'pricing',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/pages/pricing/pricing-1.vue'),
                    },
                    {
                        path: '2',
                        name: 'pricing.pricing-2',
                        meta: {
                            label: 'Pricing Two',
                            parentKey: 'pricing',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/pages/pricing/pricing-2.vue'),
                    },
                ]
            },
            {
                path: '/auth/',
                meta: {
                    key: 'auth',
                    label: 'Auth Pages',
                    icon: 'ti ti-lock',
                },
                children: [
                    {
                        path: 'login',
                        name: 'auth.login',
                        meta: {
                            label: 'Login',
                            parentKey: 'auth',
                        },
                        component: () => import('@/views/auth/login.vue'),
                    },
                    {
                        path: 'register',
                        name: 'auth.register',
                        meta: {
                            label: 'Register',
                            parentKey: 'auth',
                        },
                        component: () => import('@/views/auth/register.vue'),
                    },
                    {
                        path: 'logout',
                        name: 'auth.logout',
                        meta: {
                            label: 'Logout',
                            parentKey: 'auth',
                        },
                        component: () => import('@/views/auth/logout.vue'),
                    },
                    {
                        path: 'recover-password',
                        name: 'auth.recover-password',
                        meta: {
                            label: 'Recover Password',
                            parentKey: 'auth',
                        },
                        component: () => import('@/views/auth/recover-password.vue'),
                    },
                    {
                        path: 'create-password',
                        name: 'auth.create-password',
                        meta: {
                            label: 'Create Password',
                            parentKey: 'auth',
                        },
                        component: () => import('@/views/auth/create-password.vue'),
                    },
                    {
                        path: 'lock-screen',
                        name: 'auth.lock-screen',
                        meta: {
                            label: 'Lock Screen',
                            parentKey: 'auth',
                        },
                        component: () => import('@/views/auth/lock-screen.vue'),
                    },
                    {
                        path: 'confirm-mail',
                        name: 'auth.confirm-mail',
                        meta: {
                            label: 'Confirm Mail',
                            parentKey: 'auth',
                        },
                        component: () => import('@/views/auth/confirm-mail.vue'),
                    },
                    {
                        path: 'login-pin',
                        name: 'auth.login-pin',
                        meta: {
                            label: 'Login with PIN',
                            parentKey: 'auth',
                        },
                        component: () => import('@/views/auth/login-pin.vue'),
                    },
                    {
                        path: '2fa',
                        name: 'auth.2fa',
                        meta: {
                            label: '2FA',
                            parentKey: 'auth',
                        },
                        component: () => import('@/views/auth/2fa.vue'),
                    },
                    {
                        path: 'account-deactivation',
                        name: 'auth.account-deactivation',
                        meta: {
                            label: 'Account Deactivation',
                            parentKey: 'auth',
                        },
                        component: () => import('@/views/auth/account-deactivation.vue'),
                    },
                ]
            },
            {
                path: '/error/',
                meta: {
                    key: 'error',
                    label: 'Error Pages',
                    icon: 'ti ti-server-2',
                },
                children: [
                    {
                        path: '400',
                        name: 'error.400',
                        meta: {
                            label: '400 Bad Request',
                            parentKey: 'error',
                        },
                        component: () => import('@/views/error/400.vue'),
                    },
                    {
                        path: '401',
                        name: 'error.401',
                        meta: {
                            label: '401 Unauthorized',
                            parentKey: 'error',
                        },
                        component: () => import('@/views/error/401.vue'),
                    },
                    {
                        path: '403',
                        name: 'error.403',
                        meta: {
                            label: '403 Forbidden',
                            parentKey: 'error',
                        },
                        component: () => import('@/views/error/403.vue'),
                    },
                    {
                        path: '404',
                        name: 'error.404',
                        meta: {
                            label: '404 Not Found',
                            parentKey: 'error',
                        },
                        component: () => import('@/views/error/404.vue'),
                    },
                    {
                        path: '408',
                        name: 'error.408',
                        meta: {
                            label: '408 Request Timeout',
                            parentKey: 'error',
                        },
                        component: () => import('@/views/error/408.vue'),
                    },
                    {
                        path: '500',
                        name: 'error.500',
                        meta: {
                            label: '500 Internal Server',
                            parentKey: 'error',
                        },
                        component: () => import('@/views/error/500.vue'),
                    },
                    {
                        path: '501',
                        name: 'error.501',
                        meta: {
                            label: '501 Not Implemented',
                            parentKey: 'error',
                        },
                        component: () => import('@/views/error/501.vue'),
                    },
                    {
                        path: '502',
                        name: 'error.502',
                        meta: {
                            label: '502 Service Overloaded',
                            parentKey: 'error',
                        },
                        component: () => import('@/views/error/502.vue'),
                    },
                    {
                        path: '503',
                        name: 'error.503',
                        meta: {
                            label: '503 Service Unavailable',
                            parentKey: 'error',
                        },
                        component: () => import('@/views/error/503.vue'),
                    },
                    {
                        path: '404-alt',
                        name: 'error.404-alt',
                        meta: {
                            label: 'Error 404 Alt',
                            parentKey: 'error',
                        },
                        component: () => import('@/views/error/404-alt.vue'),
                    },
                ]
            },
            {
                path: '/email-templates/',
                meta: {
                    key: 'email',
                    label: 'Email Templates',
                    icon: 'ti ti-news',
                },
                children: [
                    {
                        path: 'basic',
                        name: 'email.basic',
                        meta: {
                            label: 'Basic Email',
                            requiresAuth: true,
                            parentKey: 'email',
                            target: '_blank'
                        },
                        component: () => import('@/views/pages/email-template/basic.vue'),
                    },
                    {
                        path: 'invoice',
                        name: 'email.invoice',
                        meta: {
                            label: 'Purchase Invoice',
                            requiresAuth: true,
                            parentKey: 'email',
                            target: '_blank'
                        },
                        component: () => import('@/views/pages/email-template/invoice.vue'),
                    },
                    {
                        path: 'activation',
                        name: 'email.activation',
                        meta: {
                            label: 'Account Activation',
                            requiresAuth: true,
                            parentKey: 'email',
                            target: '_blank'
                        },
                        component: () => import('@/views/pages/email-template/activation.vue'),
                    },
                ]
            },
        ]
    },
    {
        path: '/',
        meta: {
            label: 'Components',
            key: 'components',
            isTitle: true,
            icon: 'ti ti-components'
        },
        children: [
            {
                path: 'ui/',
                meta: {
                    key: 'base-ui',
                    label: 'Base UI',
                    icon: 'ti ti-brightness',
                },
                children: [
                    {
                        path: 'accordions',
                        name: 'ui.accordions',
                        meta: {
                            label: 'Accordions',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/accordions.vue'),
                    },
                    {
                        path: 'alerts',
                        name: 'ui.alert',
                        meta: {
                            label: 'Alert',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/alerts.vue'),
                    },
                    {
                        path: 'avatars',
                        name: 'ui.avatars',
                        meta: {
                            label: 'Avatars',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/avatars.vue'),
                    },
                    {
                        path: 'badges',
                        name: 'ui.badges',
                        meta: {
                            label: 'Badges',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/badges.vue'),
                    },
                    {
                        path: 'breadcrumb',
                        name: 'ui.breadcrumb',
                        meta: {
                            label: 'Breadcrumb',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/breadcrumb.vue'),
                    },
                    {
                        path: 'buttons',
                        name: 'ui.buttons',
                        meta: {
                            label: 'Buttons',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/buttons.vue'),
                    },
                    {
                        path: 'cards',
                        name: 'ui.cards',
                        meta: {
                            label: 'Cards',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/cards.vue'),
                    },
                    {
                        path: 'carousel',
                        name: 'ui.carousel',
                        meta: {
                            label: 'Carousel',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/carousel.vue'),
                    },
                    {
                        path: 'collapse',
                        name: 'ui.collapse',
                        meta: {
                            label: 'Collapse',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/collapse.vue'),
                    },
                    {
                        path: 'dropdowns',
                        name: 'ui.dropdowns',
                        meta: {
                            label: 'Dropdowns',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/dropdowns.vue'),
                    },
                    {
                        path: 'ratios',
                        name: 'ui.ratios',
                        meta: {
                            label: 'Ratios',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/ratios.vue'),
                    },
                    {
                        path: 'grid',
                        name: 'ui.grid',
                        meta: {
                            label: 'Grid',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/grid.vue'),
                    },
                    {
                        path: 'links',
                        name: 'ui.links',
                        meta: {
                            label: 'Links',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/links.vue'),
                    },
                    {
                        path: 'listGroup',
                        name: 'ui.listGroup',
                        meta: {
                            label: 'List Group',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/list-group.vue'),
                    },
                    {
                        path: 'modals',
                        name: 'ui.modals',
                        meta: {
                            label: 'Modals',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/modals.vue'),
                    },
                    {
                        path: 'notifications',
                        name: 'ui.notifications',
                        meta: {
                            label: 'Notifications',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/notifications.vue'),
                    },
                    {
                        path: 'offcanvas',
                        name: 'ui.offcanvas',
                        meta: {
                            label: 'Offcanvas',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/offcanvas.vue'),
                    },
                    {
                        path: 'placeholders',
                        name: 'ui.placeholders',
                        meta: {
                            label: 'Placeholders',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/placeholders.vue'),
                    },
                    {
                        path: 'pagination',
                        name: 'ui.pagination',
                        meta: {
                            label: 'Pagination',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/pagination.vue'),
                    },
                    {
                        path: 'popovers',
                        name: 'ui.popovers',
                        meta: {
                            label: 'Popovers',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/popovers.vue'),
                    },
                    {
                        path: 'progress',
                        name: 'ui.progress',
                        meta: {
                            label: 'Progress',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/progress.vue'),
                    },
                    {
                        path: 'scrollspy',
                        name: 'ui.scrollspy',
                        meta: {
                            label: 'Scrollspy',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/scrollspy.vue'),
                    },
                    {
                        path: 'spinners',
                        name: 'ui.spinners',
                        meta: {
                            label: 'Spinners',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/spinners.vue'),
                    },
                    {
                        path: 'tabs',
                        name: 'ui.tabs',
                        meta: {
                            label: 'Tabs',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/tabs.vue'),
                    },
                    {
                        path: 'tooltips',
                        name: 'ui.tooltips',
                        meta: {
                            label: 'Tooltips',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/tooltips.vue'),
                    },
                    {
                        path: 'typography',
                        name: 'ui.typography',
                        meta: {
                            label: 'Typography',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/typography.vue'),
                    },
                    {
                        path: 'utilities',
                        name: 'ui.utilities',
                        meta: {
                            label: 'Utilities',
                            parentKey: 'base-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/ui/utilities.vue'),
                    },
                ]
            },
            {
                path: 'extended/',
                meta: {
                    key: 'extended-ui',
                    label: 'Extended UI',
                    icon: 'ti ti-alien',
                },
                children: [
                    {
                        path: 'dragula',
                        name: 'ui.dragula',
                        meta: {
                            label: 'Dragula',
                            parentKey: 'extended-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/extended-ui/dragula.vue'),
                    },
                    {
                        path: 'sweetalerts',
                        name: 'ui.sweetalerts',
                        meta: {
                            label: 'Sweet Alerts',
                            parentKey: 'extended-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/extended-ui/sweetalerts.vue'),
                    },
                    {
                        path: 'ratings',
                        name: 'ui.ratings',
                        meta: {
                            label: 'Ratings',
                            parentKey: 'extended-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/extended-ui/ratings.vue'),
                    },
                    {
                        path: 'scrollbar',
                        name: 'ui.scrollbar',
                        meta: {
                            label: 'Scrollbar',
                            parentKey: 'extended-ui',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/extended-ui/scrollbar.vue'),
                    },
                ]
            },
            {
                path: 'icons/',
                meta: {
                    key: 'icons',
                    label: 'Icons',
                    icon: 'ti ti-leaf',
                },
                children: [
                    {
                        path: 'tabler',
                        name: 'icons.tabler',
                        meta: {
                            label: 'Tabler',
                            parentKey: 'icons',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/icons/tabler.vue'),
                    },
                    {
                        path: 'solar',
                        name: 'icons.solar',
                        meta: {
                            label: 'Solar',
                            parentKey: 'icons',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/icons/solar.vue'),
                    }
                ]
            },
            {
                path: 'charts/',
                meta: {
                    key: 'charts',
                    label: 'Charts',
                    icon: 'ti ti-chart-arcs',
                },
                children: [
                    {
                        path: 'area',
                        name: 'charts.area',
                        meta: {
                            label: 'Area',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/area/index.vue'),
                    },
                    {
                        path: 'bar',
                        name: 'charts.bar',
                        meta: {
                            label: 'Bar',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/bar/index.vue'),
                    },
                    {
                        path: 'bubble',
                        name: 'charts.bubble',
                        meta: {
                            label: 'Bubble',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/bubble/index.vue'),
                    },
                    {
                        path: 'candlestick',
                        name: 'charts.candlestick',
                        meta: {
                            label: 'Candlestick',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/candlestick/index.vue'),
                    },
                    {
                        path: 'column',
                        name: 'charts.column',
                        meta: {
                            label: 'Column',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/column/index.vue'),
                    },
                    {
                        path: 'heatmap',
                        name: 'charts.heatmap',
                        meta: {
                            label: 'Heatmap',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/heatmap/index.vue'),
                    },
                    {
                        path: 'line',
                        name: 'charts.line',
                        meta: {
                            label: 'Line',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/line/index.vue'),
                    },
                    {
                        path: 'mixed',
                        name: 'charts.mixed',
                        meta: {
                            label: 'Mixed',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/mixed/index.vue'),
                    },
                    {
                        path: 'timeline',
                        name: 'charts.timeline',
                        meta: {
                            label: 'Timeline',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/timeline/index.vue'),
                    },
                    {
                        path: 'boxplot',
                        name: 'charts.boxplot',
                        meta: {
                            label: 'Boxplot',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/boxplot/index.vue'),
                    },
                    {
                        path: 'treemap',
                        name: 'charts.treemap',
                        meta: {
                            label: 'Treemap',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/treemap/index.vue'),
                    },
                    {
                        path: 'pie',
                        name: 'charts.pie',
                        meta: {
                            label: 'Pie',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/pie/index.vue'),
                    },
                    {
                        path: 'radar',
                        name: 'charts.radar',
                        meta: {
                            label: 'Radar',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/radar/index.vue'),
                    },
                    {
                        path: 'radialbar',
                        name: 'charts.radialbar',
                        meta: {
                            label: 'RadialBar',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/radialBar/index.vue'),
                    },
                    {
                        path: 'scatter',
                        name: 'charts.scatter',
                        meta: {
                            label: 'Scatter',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/scatter/index.vue'),
                    },
                    {
                        path: 'polar',
                        name: 'charts.polar',
                        meta: {
                            label: 'Polar Area',
                            parentKey: 'charts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/charts/polar/index.vue'),
                    },
                ]
            },
            {
                path: 'forms/',
                meta: {
                    key: 'forms',
                    label: 'Forms',
                    icon: 'ti ti-forms',
                },
                children: [
                    {
                        path: 'basic',
                        name: 'forms.basic',
                        meta: {
                            label: 'Basic Elements',
                            parentKey: 'forms',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/forms/basic.vue'),
                    },
                    {
                        path: 'inputmask',
                        name: 'forms.inputmask',
                        meta: {
                            label: 'Inputmask',
                            parentKey: 'forms',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/forms/input-mask.vue'),
                    },
                    {
                        path: 'picker',
                        name: 'forms.picker',
                        meta: {
                            label: 'Picker',
                            parentKey: 'forms',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/forms/picker.vue'),
                    },
                    {
                        path: 'select',
                        name: 'forms.select',
                        meta: {
                            label: 'Select',
                            parentKey: 'forms',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/forms/select.vue'),
                    },
                    {
                        path: 'slider',
                        name: 'forms.slider',
                        meta: {
                            label: 'Range Slider',
                            parentKey: 'forms',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/forms/slider.vue'),
                    },
                    {
                        path: 'validation',
                        name: 'forms.validation',
                        meta: {
                            label: 'Validation',
                            parentKey: 'forms',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/forms/validation.vue'),
                    },
                    {
                        path: 'wizard',
                        name: 'forms.wizard',
                        meta: {
                            label: 'Wizard',
                            parentKey: 'forms',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/forms/wizard.vue'),
                    },
                    {
                        path: 'upload',
                        name: 'forms.upload',
                        meta: {
                            label: 'File Upload',
                            parentKey: 'forms',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/forms/file-uploads.vue'),
                    },
                    {
                        path: 'editors',
                        name: 'forms.editors',
                        meta: {
                            label: 'Editors',
                            parentKey: 'forms',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/forms/editors.vue'),
                    },
                    {
                        path: 'layouts',
                        name: 'forms.layouts',
                        meta: {
                            label: 'Layouts',
                            parentKey: 'forms',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/forms/layouts.vue'),
                    },
                ]
            },
            {
                path: 'tables/',
                meta: {
                    key: 'tables',
                    label: 'Tables',
                    icon: 'ti ti-table',
                },
                children: [
                    {
                        path: 'basic',
                        name: 'tables.basic',
                        meta: {
                            label: 'Basic Tables',
                            parentKey: 'tables',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/tables/basic.vue'),
                    },
                    {
                        path: 'gridjs',
                        name: 'tables.gridjs',
                        meta: {
                            label: 'Gridjs Tables',
                            parentKey: 'tables',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/tables/gridjs/index.vue'),
                    }
                ]
            },
            {
                path: 'maps/',
                meta: {
                    key: 'maps',
                    label: 'Maps',
                    icon: 'ti ti-map-pin',
                },
                children: [
                    {
                        path: 'google',
                        name: 'maps.google',
                        meta: {
                            label: 'Google Maps',
                            parentKey: 'maps',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/maps/google.vue'),
                    },
                    {
                        path: 'vector',
                        name: 'maps.vector',
                        meta: {
                            label: 'Vector Maps',
                            parentKey: 'maps',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/maps/vector.vue'),
                    },
                    {
                        path: 'leaflet',
                        name: 'maps.leaflet',
                        meta: {
                            label: 'Leaflet Maps',
                            parentKey: 'maps',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/maps/leaflet.vue'),
                    },
                ]
            },
        ],

    },
    {
        path: '/',
        meta: {
            label: 'More',
            key: 'more',
            isTitle: true,
            icon: 'ti ti-dots'
        },
        children: [
            {
                path: 'layouts/',
                meta: {
                    key: 'layouts',
                    label: 'Layouts',
                    icon: 'ti ti-layout',
                },
                children: [
                    {
                        path: 'vertical',
                        name: 'layouts.vertical',
                        meta: {
                            label: 'Vertical',
                            parentKey: 'layouts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/layouts/vertical.vue'),
                    },
                    {
                        path: 'horizontal',
                        name: 'layouts.horizontal',
                        meta: {
                            label: 'Horizontal',
                            parentKey: 'layouts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/layouts/horizontal.vue'),
                    },
                    {
                        path: 'compact',
                        name: 'layouts.compact',
                        meta: {
                            label: 'Compact',
                            parentKey: 'layouts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/layouts/compact.vue'),
                    },
                    {
                        path: 'detached',
                        name: 'layouts.detached',
                        meta: {
                            label: 'Detached',
                            parentKey: 'layouts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/layouts/detached.vue'),
                    },
                    {
                        path: 'full-view',
                        name: 'layouts.full-view',
                        meta: {
                            label: 'Full',
                            parentKey: 'layouts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/layouts/full-view.vue'),
                    },
                    {
                        path: 'fullscreen-view',
                        name: 'layouts.fullscreen-view',
                        meta: {
                            label: 'Fullscreen',
                            parentKey: 'layouts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/layouts/fullscreen-view.vue'),
                    },
                    {
                        path: 'hover-menu',
                        name: 'layouts.hover-menu',
                        meta: {
                            label: 'Hover',
                            parentKey: 'layouts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/layouts/hover-menu.vue'),
                    },
                    {
                        path: 'icon-view',
                        name: 'layouts.icon-view',
                        meta: {
                            label: 'Icon View',
                            parentKey: 'layouts',
                            requiresAuth: true,
                        },
                        component: () => import('@/views/layouts/icon-view.vue'),
                    },
                ]
            },
        ]
    }*/
];
