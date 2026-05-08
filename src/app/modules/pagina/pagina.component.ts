import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Product } from 'src/app/Data/interface/product';
import { ProductService } from 'src/app/Data/services/product-service';

import { ShowProductsComponent } from 'src/app/Components/show-products/show-products.component';
import { EntregasComponent } from 'src/app/Components/entregas/entregas.component';
import {InfoUsuarioComponent} from 'src/app/Components/info-usuario/info-usuario.component';
@Component({
  selector: 'app-pagina',
  templateUrl: './pagina.component.html',
  styleUrls: ['./pagina.component.scss'],
  standalone: true,
  imports: [
   CommonModule,
    FormsModule,
    IonicModule,
    ShowProductsComponent,
    EntregasComponent,
    InfoUsuarioComponent
    
  ]
})
export class PaginaComponent implements OnInit {
  nombre: string = "Kevin Reyes";
  listaProductos: Product[] = [];

  constructor(public productoServices: ProductService) { }
 recibirMensaje(evento: Product) {
    this.productoServices.push(evento);
  }
  ngOnInit() {
    this.listaProductos = this.productoServices.getProduct();
  }
}