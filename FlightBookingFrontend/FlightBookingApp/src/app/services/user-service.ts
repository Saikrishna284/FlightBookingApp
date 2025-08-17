import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ILoginCredentials } from '../../../Interface/ILoginCredentails';
import { IRegister } from '../../../Interface/IRegister';

@Injectable({
  providedIn: 'root'
})
export class userService {

  constructor(private httpClient : HttpClient) { }

  baseUrl : string = 'http://localhost:5168/api/Users/';

  login(loginCredentials : ILoginCredentials):Observable<any>
  {
     return this.httpClient.post<any>(`${this.baseUrl}Login`, loginCredentials);
  }

  register(registerDetails : IRegister):Observable<any>
  {
    return this.httpClient.post<any>(`${this.baseUrl}Register`, registerDetails);
  }

  getProfile(userId: number):Observable<any>
  {
    return this.httpClient.get<any>(`${this.baseUrl}GetUserById/${userId}`);
  }

  deleteProfile(userId: number):Observable<any>
  {
      return this.httpClient.get<any>(`${this.baseUrl}DeleteUser/${userId}`);
  }

  updateProfile(userId: number, updateProfile: any):Observable<any>
  {
      return this.httpClient.put<any>(`${this.baseUrl}UpdateUser/${userId}`,updateProfile);
  }

  getTotalUsers(): Observable<any>
  {
    return this.httpClient.get<any>(this.baseUrl + `GetTotalUsers`);
  }

  getAllUsers(): Observable<any>
  {
    return this.httpClient.get<any>(this.baseUrl + `GetAllUsers`);
  }

 

  }

