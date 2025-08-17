import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-header',
  standalone: false,
  templateUrl: './admin-header.component.html',
  styleUrl: './admin-header.component.css'
})

export class AdminHeaderComponent {
  
   constructor(private authService: AuthService ) { } 
      
   onLogout(event?: Event): void {
     if(event)
     {
        event.preventDefault();
     }
      this.authService.logout();
   }
   
}
