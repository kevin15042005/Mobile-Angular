import { NgModule } from '@angular/core';
import {
  PreloadAllModules,
  RouterModule,
  Routes
} from '@angular/router';
import { PaginaComponent }
  from './modules/pagina/pagina.component';
import { ProductoVentaPage }
  from './modules/productos-venta/productos-venta.page';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'pagina',
    pathMatch: 'full'
  },
  {
    path: 'pagina',
    component: PaginaComponent
  },
  {
    path: 'productos-venta',
    component: ProductoVentaPage
  }
];
@NgModule({
  imports: [
    RouterModule.forRoot(
      routes,
      {
        preloadingStrategy: PreloadAllModules
      }
    )
  ],
  exports: [RouterModule]
})

export class AppRoutingModule { }