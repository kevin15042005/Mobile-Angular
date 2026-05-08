import { Injectable } from '@angular/core';
import { Product } from '../interface/product';


@Injectable({
  providedIn: 'root',
})
export class ProductService {

  misProductos: Product[] = []
  getProduct():Product[]{
    return this.misProductos
  }
  push(producto: Product){
    this.misProductos.push(producto)
  }
  delete(id: number){
    this.misProductos = this.misProductos.filter(producto => producto.id !== id);
  }
}
