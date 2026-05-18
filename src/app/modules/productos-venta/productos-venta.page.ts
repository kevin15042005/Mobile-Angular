  import { CommonModule } from '@angular/common';
  import { Component, OnInit } from '@angular/core';
  import { FormsModule } from '@angular/forms';

  import { IonicModule } from '@ionic/angular';

  import { Product } from 'src/app/Data/interface/product';
  import { ProductService } from 'src/app/Data/services/product-service';

  import { ShowProductsComponent } from 'src/app/Components/show-products/show-products.component';
  import { AppProductsComponent } from 'src/app/Components/app-products/app-products.component';
import { push } from 'ionicons/icons';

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


    ngOnInit() {
if (this.productoServices.misproductos.length===0) {
this.obtenerProductosApi()
}else{
  this.listaProductos = this.productoServices.getProduct()
}

    }

    mensajeObtenido: string = "";
    
    listaProductos: Product[] = [];
    constructor(public productoServices: ProductService) { }
    recibirMensaje(evento: Product) {
      this.adicionaerProducto(evento);
    }
    //SUbscribe suscribirse este a la espera a el metdo al otro metodo de product api 

    //Obtener
   obtenerProductosApi() {

  this.productoServices.getProductosApi().subscribe({

    next: (res: Product[]) => {

      this.productoServices.misproductos = res;

      this.listaProductos = this.productoServices.getProduct();

    },

    error:(err)=>{

      alert("NO se pudo obtener")
      console.error("Error",err)

    }

  })

}

///Adicionar producto

adicionaerProducto(producto: Product){

  this.productoServices.push(producto);

  this.listaProductos = this.productoServices.getProduct();

  alert("Producto ingresado correctamente");

}

    /////////////////////////////////
    eliminarProductos(id: number) {
      this.productoServices.delete(id);
      this.listaProductos = this.productoServices.getProduct()
    }
  
  }
