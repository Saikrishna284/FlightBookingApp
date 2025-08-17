import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { userService } from '../../services/user-service';
import { ILoginCredentials } from '../../../../Interface/ILoginCredentails';
import { Router } from '@angular/router';
import { response } from 'express';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent{
  errorMessage: string = '';
  userRole: string | null = '';

  loginForm  = new FormGroup({
      email : new FormControl('', [Validators.required, Validators.email]),
      password : new FormControl('', [Validators.required])

});



constructor(private userService : userService, private router : Router, private authService: AuthService) { }



Login()
{
  
  if(this.loginForm.valid)
  {
    const credentilas : ILoginCredentials = {
      email : this.loginForm.value.email!,
      password : this.loginForm.value.password!
    }
  
    this.userService.login(credentilas).subscribe(
      {
        next:(response) =>
        {
          //console.log(response);
          localStorage.setItem('token', response.token);

          const redirectUrl = this.authService.getRedirectUrl() || '/';
          
          this.userRole = this.authService.getUserRoleFromToken();
          
          if(this.userRole === 'Admin')
          {
            this.router.navigate(['admin']);
          }
          else
          {
            if(redirectUrl.length > 1)
              {
                this.authService.clearRedirectUrl();
                this.router.navigateByUrl(redirectUrl);
              }
              else
              {
                this.router.navigate(['search-flights']);
              }

          }
        
         },
        error: (err) => {
          if (err.status === 401) {
            this.errorMessage = 'Invalid login attempt!';
          } else {
            this.errorMessage = 'An error occurred. Please try again later.';
          }
      }
    });

  }
 }

}
