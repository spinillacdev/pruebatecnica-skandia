import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductCardResponse } from '../models/product-card.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private readonly API_URL = `${environment.apiUrl}/test-front-end-skandia/cards`;

  constructor(private http: HttpClient) { }

  getProductCards(): Observable<ProductCardResponse> {
    return this.http.get<ProductCardResponse>(this.API_URL);
  }
}
