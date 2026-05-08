import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-entregas',
  templateUrl: './entregas.component.html',
  styleUrls: ['./entregas.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonicModule
  ]
})
export class EntregasComponent implements OnInit {

  bloqueado: boolean = false;

  nombre: string = "Kevin";
  direccion: string = "Calle 123";
  telefono: string = "3202837622";
  ciudad: string = "Bogota";

  constructor() { }

  ngOnInit() {
    console.log("EntregasComponent inicializado");
  }

  bloquear() {
    this.bloqueado = !this.bloqueado;
  }

}