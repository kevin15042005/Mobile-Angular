import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Product } from 'src/app/Data/interface/product';
import { ProductService } from 'src/app/Data/services/product-service';

import { ShowProductsComponent } from 'src/app/Components/show-products/show-products.component';
import { AppProductsComponent } from 'src/app/Components/app-products/app-products.component';

@Component({
  selector: 'app-productos-venta',
  templateUrl: './productos-venta.page.html',
  styleUrls: ['./productos-venta.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ShowProductsComponent,
    AppProductsComponent
  ]
})
export class ProductoVentaPage implements OnInit {
  mensajeObtenido: string = "";
  listaProductos: Product[] = [];



  constructor(public productoServices: ProductService) { }

  recibirMensaje(evento: Product) {
    this.productoServices.push(evento);
  }
  eliminarProductos(id: number) {
    this.listaProductos = this.listaProductos.filter(producto => producto.id !== id); 
this.productoServices.delete(id);
  }
  ngOnInit() {
    this.listaProductos = this.productoServices.getProduct();
  }

}
