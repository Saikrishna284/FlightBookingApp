import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  constructor(private httpClient : HttpClient) { }

  baseUrl : string = 'http://localhost:5168/api/Bookings/';

  book(bookingData : any):Observable<any>
  {
    return this.httpClient.post<any>(`${this.baseUrl}Book`,bookingData);
  }

  getBookingsByuserId(userID : number):Observable<any>
  {
     return this.httpClient.get<any>(`${this.baseUrl}GetBookingsByUserId/${userID}`);
  }

  cancelBooking(bookingId : number):Observable<any>
  {
    return this.httpClient.put<any>(`${this.baseUrl}CancelBooking/${bookingId}`,null);
  }

  getTotalBookings(): Observable<any>
  {
    return this.httpClient.get<any>(this.baseUrl + `GetTotalBookings`);
  }

  getAllBookings(): Observable<any>
  {
    return this.httpClient.get<any>(this.baseUrl + `GetAllBookings`);
  }

}
