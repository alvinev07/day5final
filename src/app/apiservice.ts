import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  constructor(private http: HttpClient ) { }
  getproducts() {
    return this.http.get('https://69d8b7370576c9388259e0a0.mockapi.io/api/bikes');
  }
  getproductsbyid(id: number) {
    
    return this.http.get(`https://69d8b7370576c9388259e0a0.mockapi.io/api/bikes?id=${id}`);
    
  }
}
