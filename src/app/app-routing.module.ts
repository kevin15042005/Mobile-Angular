import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { PaginaComponent } from './pagina/pagina.component';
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
    path: 'folder/:id',
    loadChildren: () => import('./folder/folder.module').then( m => m.FolderPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
