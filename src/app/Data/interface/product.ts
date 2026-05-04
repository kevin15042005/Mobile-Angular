import {Rating} from "./rating"

export interface Product {
  id:number,
  title:string,
  price:string,
  description:string,
  category:string,
  image:string,
  ratings:Rating
}
