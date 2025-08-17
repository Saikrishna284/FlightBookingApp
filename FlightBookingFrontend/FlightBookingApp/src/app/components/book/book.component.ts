import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FlightService } from '../../services/flight-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-book',
  standalone: false,
  templateUrl: './book.component.html',
  styleUrl: './book.component.css'
})
export class BookComponent implements OnInit{

  bookingForm!: FormGroup;
  flightID!: string;
  userID!: number | null;
  flightDetails: any;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private flightService: FlightService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.flightID = this.route.snapshot.params['flightID'];
    this.userID = this.authService.getUserIdFromToken();

    this.initForm();

    this.flightService.getFlightById(this.flightID).subscribe(response => {
      this.flightDetails = response;
    });
  }

  initForm(): void {
    this.bookingForm = this.fb.group({
      class: ['Economy', Validators.required],
      noOfTickets: [1, [Validators.required, Validators.min(1)]],
      passengers: this.fb.array([
        this.createPassenger()
      ])
    });
  }

  get passengers(): FormArray {
    return this.bookingForm.get('passengers') as FormArray;
  }

  createPassenger(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required, Validators.minLength(3), Validators.pattern('[a-zA-Z\\s]+$')],
      age: [3, [Validators.required, Validators.min(3), Validators.max(120)]]
    });
  }

  increment(): void {
    let current = this.bookingForm.value.noOfTickets;
    this.bookingForm.patchValue({ noOfTickets: current + 1 });
    this.passengers.push(this.createPassenger());
  }

  decrement(): void {
    let current = this.bookingForm.value.noOfTickets;
    if (current > 1) {
      this.bookingForm.patchValue({ noOfTickets: current - 1 });
      this.passengers.removeAt(this.passengers.length - 1);
    }
  }

  goToPayment(): void {
    if (this.bookingForm.invalid || !this.flightDetails || !this.userID) {
      
      Swal.fire("Please fill the form!");
      return;
    }

    const bookingData = {
      userID: this.userID,
      flightID: parseInt(this.flightID),
      ...this.bookingForm.value,  // includes class, noOfTickets, passengers
      payment: {
        paymentMethod: '',         // will be added in payment component
        paymentStatus: 'Pending'   // default status
      }
    };

    this.router.navigate(['/payment'], { state: { booking: bookingData } });
  }
}
      
  

  
 


