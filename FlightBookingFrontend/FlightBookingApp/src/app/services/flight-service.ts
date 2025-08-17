import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FlightService {

  constructor(private httpClient : HttpClient) { }

  baseUrl : string = 'http://localhost:5168/api/Flights';

  searchFlights(source:string, destination:string, date:string):Observable<any>
  {
    return this.httpClient.get<any>(this.baseUrl + `/SearchFlights?source=${source}&destination=${destination}&date=${date}`);
  }

  getFlightById(flightId: string): Observable<any>
  {
    return this.httpClient.get<any>(this.baseUrl + `/GetFlightById/${flightId}`);
  }
  
  getAllFlights(): Observable<any>
  {
    return this.httpClient.get<any>(this.baseUrl + `/GetAllFlights`);
  }

  deleteFlight(flightId: number): Observable<any>
  {
    return this.httpClient.delete<any>(this.baseUrl + `/DeleteFlight/${flightId}`);
  }

  addNewFlight(newFlight: any): Observable<any>
  {
    return this.httpClient.post<any>(this.baseUrl + `/AddNewFlight`, newFlight);
  }

  editFlight(flightId: number, updatedFlight : any)
  {
    return this.httpClient.put<any>(this.baseUrl + `/UpdateFlight/${flightId}`, updatedFlight);
  }
  
  getTotalFlight(): Observable<any>
  {
    return this.httpClient.get<any>(this.baseUrl + `/GetTotalFlights`);
  }

}
