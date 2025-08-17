import { Component, OnInit } from '@angular/core';
import { userService } from '../../services/user-service';
import { AuthService } from '../../services/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit{

  userDetails:  any ;
  userID: number | null | undefined;
  toggle : boolean =  false;
  confirmationToDelete : boolean = false;
  editMode: boolean = false;
  editForm!: FormGroup;
  role: string | null = '';

  user : any =
  {
    name : '',
    email : '',
    phone : ''
  }


  constructor( private fb: FormBuilder,private userService: userService, private authService: AuthService) {
  
  }

  ngOnInit(): void {
    this.userID =  this.authService.getUserIdFromToken();
    this.role = this.authService.getUserRoleFromToken();
    this.userService.getProfile(this.userID!).subscribe(
      (response) => this.user = response); 
      this.initForm(); 
}

initForm() {
  this.editForm = this.fb.group({
    userID :this.userID,
    name: [this.user.name, Validators.required],
    email: [this.user.email, [Validators.required, Validators.email]],
    phone: [this.user.phone, Validators.required],
    password : ['', Validators.required]
  });
}

toggleEdit() {
  this.editMode = true;
  this.initForm(); // reinitialize with latest user data
}

cancelEdit() {
  this.editMode = false;
}

  deleteToggle()
  {
    this.toggle = true;
  }


  cancelDelete() {
    this.toggle = false;
  }
  confirmDelete() {
    if (this.userID != null) {
      this.userService.deleteProfile(this.userID).subscribe({
        next: () => {
          Swal.fire({
                      title: "Deletion",
                      text: "Your profile deleted successfully",
                      icon: "error"
                    });
          this.authService.logout();
          // Optionally redirect or clear data
        },
        error: (err) => {
          console.error('Error deleting profile:', err);
        }
      });
    }
  
  }

  saveChanges() {
    if (this.editForm.valid && this.userID != null) {
      const updatedUser = this.editForm.value;
      this.userService.updateProfile(this.userID, updatedUser).subscribe({
        next: () => {
          Swal.fire({
            title: "Updation",
            text: "Your profile updated successfully",
            icon: "info"
          });
          this.user = updatedUser; 
          this.editMode = false;
        },
        error: (err) => {
          console.error('Update failed:', err);
        }
      });
    }


  }

}
