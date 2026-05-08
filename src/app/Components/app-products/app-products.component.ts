import { Component, EventEmitter, Output } from '@angular/core';
import { Product } from 'src/app/Data/interface/product';
import { IonicModule} from '@ionic/angular';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-app-products',
  templateUrl: './app-products.component.html',
  styleUrls: ['./app-products.component.scss'],
  imports: [FormsModule,IonicModule],
  standalone: true
})

export class AppProductsComponent {


  nombre: string = ""
  precio: number = 0
  descripcion: string = ""
  categoria: string = ""
  urlImagen: string = ""
  puntuacion: number = 0
  catPersonas: number = 0
  mensaje: string = ""
  productoNuevo: Product = {
    id: 0,
    title: "",
    price: 0,
    description: "",
    category: "",
    image: "",
    ratings: {
      rate: 0,
      count: 0
    }

  }
  @Output() eventoMensaje = new EventEmitter<Product>();

  agregarProductos() {
    const producto: Product = {
      id: Date.now(),
      title: this.nombre,
      price: Number(this.precio),
      description: this.descripcion,
      category: this.categoria,
      image: this.urlImagen,
      ratings: {
        rate: Number(this.puntuacion),
        count: Number(this.catPersonas)
      }
    }

    this.productoNuevo = producto;
    console.log(this.productoNuevo)
    this.eventoMensaje.emit(this.productoNuevo)
    this.limpiarCampos();
  }
limpiarCampos() {
  this.nombre = "";
  this.precio = 0;       
  this.descripcion = "";
  this.categoria = "";
  this.urlImagen = "";
  this.puntuacion = 0;    
  
  this.catPersonas = 0;  
}
  enviarMensaje() {
    this.eventoMensaje.emit(this.productoNuevo)
  }
}




