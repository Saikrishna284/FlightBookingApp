import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {

  constructor(private httpClient : HttpClient) { }

  baseUrl : string = 'http://localhost:5168/api/Passenger/GetAllPassengersByFlightId/';

  getPassengersByFlightId(flightId: string): Observable<any>
  {
    return this.httpClient.get<any>(this.baseUrl + `${flightId}`);
  }
}
