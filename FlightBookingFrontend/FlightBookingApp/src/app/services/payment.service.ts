import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor(private httpClient: HttpClient) { }
  
  baseUrl : string = 'http://localhost:5168/api/Payments';

   getTotalPayments(): Observable<any>
    {
      return this.httpClient.get<any>(this.baseUrl + `/GetPaymentsSum`);
    }

    getAllPaymentDetails(): Observable<any>
    {
      return this.httpClient.get<any>(this.baseUrl + `/GetAllPaymentDetails`);
    }

}
