import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
 
  jwtHelper = new JwtHelperService();
  private redirectUrl: string | null = null;
  private isBrowser: boolean;
  constructor(@Inject(PLATFORM_ID) platformId: Object, private router : Router) {
  this.isBrowser = isPlatformBrowser(platformId);
  }
 

  isLoggedIn(): boolean {
    const token = this.getToken();
    return token != null && !this.jwtHelper.isTokenExpired(token);
  }

  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem('token');
      this.router.navigate(['/login']);
    };
   }

  getToken(): string | null {
    if(!this.isBrowser)
    {
      return null;
    }
   return localStorage.getItem('token');
  
  }

  getDecodedToken(): any | null {
    const token = this.getToken();
    if (token) {
      // return jwtDecode(token);
     return this.jwtHelper.decodeToken(token)
    }
    return null;
  }
 
  getUserIdFromToken(): number | null {
    const decoded = this.getDecodedToken();
    const userId = decoded?.['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
    return userId ? +userId : null;
  }
 
 
  getUserRoleFromToken(): string | null {
    const decoded = this.getDecodedToken();
    return decoded?.['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || null;
  }

 
  setRedirectUrl(url: string) {
    this.redirectUrl = url;
  }

  getRedirectUrl(): string | null {
    return this.redirectUrl;
  }

  clearRedirectUrl() {
    this.redirectUrl = null;
  }



}
 

