const routes = [
  {
    // Esta es la ruta raíz que envuelve a todas las demás
    path: '/',
    // El MainLayout es donde pusiste tu código del menú lateral azul
    component: () => import('layouts/MainLayout.vue'),
    children: [
      // Inicio (Ruta: /)
      { 
        path: '', 
        name: 'inicio',
        component: () => import('pages/IndexPage.vue') 
      },
      
      // Registro (Ruta: /registro)
      { 
        path: 'registro', 
        name: 'registro',
        component: () => import('pages/Registro.vue') 
      },
      
      // Login (Ruta: /login)
      { 
        path: 'login', 
        name: 'login',
        component: () => import('pages/Login.vue') 
      },
      
      // Contacto (Ruta: /contacto)
      { 
        path: 'contacto', 
        name: 'contacto',
        component: () => import('pages/Contacto.vue') 
      }
    ]
  },

  // Captura de errores 404 - Siempre debe ir al final
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
