import { Component, OnInit } from '@angular/core';
import { BookingService } from '../../services/booking.service';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-my-bookings',
  standalone: false,
  templateUrl: './my-bookings.component.html',
  styleUrl: './my-bookings.component.css'
})
export class MyBookingsComponent implements OnInit{

 bookings : any[] = [];
 userID!: number | null;
 selectedBookingId: number | null = null;
 currentDateTime: string  = '';

 

  constructor(private bookingService : BookingService, private authService : AuthService) { }
   

  ngOnInit(): void {
    this.userID = this.authService.getUserIdFromToken();
    const now = new Date();
    this.currentDateTime  = now.toLocaleDateString();
    this.bookingService.getBookingsByuserId(this.userID!).subscribe(
      (response) => this.bookings = response.reverse()
    );
  }

  cancelToggle(bookingId: number)
  {
    this.selectedBookingId = bookingId;
  }
  cancel() {
    this.selectedBookingId= null;
  }
  confirmCancel() {
    if (this.selectedBookingId != null) {
      Swal.fire({
        title: 'Cancelling...',
        text: 'Please wait while we process your cancellation.',
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });
      this.bookingService.cancelBooking(this.selectedBookingId).subscribe({
        next: (response) => {
          Swal.fire({
            title: "Cancellation",
            text: "Your booking cancelled successfully",
            icon: "info"
          });
          
          this.fetchBookings(); 
          this.selectedBookingId = null;
        },
        error: (err) => {
          Swal.fire({
            icon: 'error',
            title: 'Oops!',
            text: 'Something went wrong. Please try again later.',
            confirmButtonColor: '#d33'
          });
        }
      });
    }
  }
  fetchBookings() {
   // this.userID = this.authService.getUserIdFromToken();
    if (this.userID) {
      this.bookingService.getBookingsByuserId(this.userID).subscribe(
        (response) => this.bookings = response
      );
    }
  }

  compareDate(deptDate:any)
  {
     if(deptDate < this.currentDateTime)
     {
       return  true;
     }
     return false;
  }

}
