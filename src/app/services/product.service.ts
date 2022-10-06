import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products! : Array<any>;
  constructor() { 
    this.products = [
      { id: 1, name: "computer", price: 6500 },
      { id: 2, name: "printer", price: 1200 },
      { id: 3, name: "computer", price: 2500 }
    ]
  }

  public getAllProducts(){
    return this.products;
  }
}
