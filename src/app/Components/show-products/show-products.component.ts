import { Component, OnInit,Input ,EventEmitter,Output} from '@angular/core';
import {Product} from "../../Data/interface/product";
import { IonicModule } from '@ionic/angular';
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-show-products',
  templateUrl: './show-products.component.html',
  styleUrls: ['./show-products.component.scss'],
  imports:[IonicModule,CommonModule],
  standalone: true
})
export class ShowProductsComponent  implements OnInit {

  ngOnInit() {
    console.log("InfoshowProductComponent incializado'")}


    @Input() productosComponent : Product[] = [];
    @Input() mostrarBoton : boolean = false;
    @Input() textoBoton: string = "Eliminar"
  constructor() { }

    @Output() eventoEliminar = new EventEmitter<number>();
    eliminarProducto(id:number){
      this.eventoEliminar.emit(id)
    }


}
