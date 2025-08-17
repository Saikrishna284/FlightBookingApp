import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-payment',
  standalone: false,
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css'
})
export class PaymentComponent  implements OnInit{

  bookingData: any;
  paymentForm!: FormGroup;
  totalAmount : number = 0;

  constructor(private router: Router, private fb: FormBuilder, private bookingService : BookingService) {}

  ngOnInit(): void {
    
    const state = history.state['booking'];
    if (state) {
      this.bookingData = state;
      console.log(this.bookingData) 
    }
  
   
    if(this.bookingData.class === "Economy")
    {
      this.totalAmount = this.bookingData.noOfTickets * 3000;
    }
    else if(this.bookingData.class === "Business")
    {
      this.totalAmount = this.bookingData.noOfTickets * 6000;
    }
    else
    {
      this.totalAmount = this.bookingData.noOfTickets * 9000;
    }

    this.paymentForm = this.fb.group({
      paymentMethod: ['UPI', Validators.required],
      paymentStatus: 'Paid',
    });
  }

  submitBooking() {
    const payment = this.paymentForm.value; // get UPI, status etc.

    const finalPayload = {
      ...this.bookingData,
      payment
    };
    Swal.fire({
            title: 'Booking...',
            text: 'Please wait while we process your booking.',
            allowOutsideClick: false,
            allowEscapeKey: false,
            didOpen: () => {
              Swal.showLoading();
            }
          });
    this.bookingService.book(finalPayload).subscribe(response => 
    {
      Swal.fire({
        title: "Booking confirmed!",
        icon: "success",
        draggable: true
      });
      this.router.navigate(['/mybookings']);
    }
    );
    
  }

}
