import { Component, OnInit } from '@angular/core';
import {AppProductsComponent} from "../Components/app-products/app-products.component";
@Component({
  selector: 'app-pagina-',
  templateUrl: './pagina.component.html',
  styleUrls: ['./pagina.component.scss'],
  standalone: true,
  imports:[AppProductsComponent]
})
export class PaginaComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
