import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: false
})
export class AppComponent {

  public appPages = [
    {
      title: 'Pagina',
      url: '/pagina',
      icon: 'home'
    },
    {
      title: 'Productos Venta',
      url: '/productos-venta',
      icon: 'cart'
    }
  ];

  public labels = ['Angular', 'Ionic'];
}