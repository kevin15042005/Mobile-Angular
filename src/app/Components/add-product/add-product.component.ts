import { Component, EventEmitter, Output } from '@angular/core';
import { IonItem, IonInput, IonLabel, IonButton } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { Product } from 'src/app/data/interfaces/product';
import { empty } from 'rxjs';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.scss'],
  imports: [ IonItem, IonInput, IonLabel, IonButton, FormsModule ]
})
export class AddProductComponent {
  nombre: string = ""
  precio: string = ""
  descripcion: string = ""
  categoria: string = ""
  urlImagen:string = ""
  puntuacion: string = ""
  cantPersonas:string = ""
  mensaje: string = "Esto es un mensaje"
  productoNuevo: Product = {
    id: 0,
    title: "",
    price: 0,
    description: "",
    category: "",
    image: "",
    rating: {
      rate: 0,
      count: 0
    }
    };
  
  @Output() eventoMensaje = new EventEmitter<Product>;
  
  agregarProducto() 
  {
    const producto: Product = {
      id: 1,
      title: this.nombre,
      price: Number(this.precio),
      description: this.descripcion,
      category: this.categoria,
      image: this.urlImagen,
      rating: {
        rate: Number(this.puntuacion),
        count: Number(this.cantPersonas)
      }
    }
    this.productoNuevo = producto;
    console.log(this.productoNuevo)
    this.enviarMensaje()
  }

  enviarMensaje()
  {
    this.eventoMensaje.emit(this.productoNuevo);
  }
}
