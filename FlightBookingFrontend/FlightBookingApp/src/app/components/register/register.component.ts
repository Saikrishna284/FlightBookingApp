import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { userService } from '../../services/user-service';
import { Router } from '@angular/router';
import { IRegister } from '../../../../Interface/IRegister';


@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  errorMessage: string = '';

  registerForm = new FormGroup(
  {
    name : new FormControl('', [Validators.required, Validators.minLength(3), Validators.pattern('[a-zA-Z\\s]+$')]),
    email : new FormControl('', [Validators.required, Validators.email]),
    phone : new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
    password : new FormControl('', [Validators.required,Validators.pattern(/^(?=.*[A-Z])(?=.*\d).{8,}$/)]),
    role : new FormControl('', [Validators.required])
});


constructor(private userService : userService , private router : Router) { }

Register()
{
  const registerDetails : IRegister = 
  {
    name : this.registerForm.value.name!,
    email : this.registerForm.value.email!,
    phone : this.registerForm.value.phone!,
    password : this.registerForm.value.password!,
    role :this.registerForm.value.role!

  }
  if(this.registerForm.valid)
  {
    this.userService.register(registerDetails).subscribe(
      {
        next : (response) =>
          {
             console.log(response);
             this.router.navigate(['/login']);
      
          },
        error : (err) =>
        {
          if (err.status === 400) {
            this.errorMessage = err.errorMessage;
          } else {
            this.errorMessage = 'An error occurred. Please try again later.';
          }

        }
  });

      }
     

  }
  
}


