import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'folder/inbox',
    pathMatch: 'full',
  },
  {
    path: 'pagina',
    loadComponent: () => import('./modules/pagina/pagina.component').then( m => m.PaginaComponent)
  },
  {
    path: 'productos-venta',
    loadComponent: () => import('./modules/productos-venta/productos-venta.page').then( m => m.ProductoVentaPage)
  }
];
