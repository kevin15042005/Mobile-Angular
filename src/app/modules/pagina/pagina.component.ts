import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from 'src/app/Data/interface/product';
import { ProductService } from 'src/app/Data/services/product-service';
import { EntregasComponent } from 'src/app/Components/entregas/entregas.component';

// 1. Importa solo IonicModule
import { IonicModule } from '@ionic/angular'; 

import { InfoUsuarioComponent } from 'src/app/Components/info-usuario/info-usuario.component';
import { ShowProductsComponent } from 'src/app/Components/show-products/show-products.component';

@Component({
  selector: 'app-pagina',
  templateUrl: './pagina.component.html',
  styleUrls: ['./pagina.component.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    IonicModule, 
    InfoUsuarioComponent, 
    ShowProductsComponent,
    EntregasComponent
  ]
})
export class PaginaComponent implements OnInit {
  nombre: string = "Kevin Reyes";
  listaProductos: Product[] = [];

  constructor(public productoServices: ProductService) { }

  ngOnInit() {
    this.listaProductos = this.productoServices.getProduct();
  }
}