import { Component, OnInit } from '@angular/core';
import { FlightService } from '../../services/flight-service';
import { userService } from '../../services/user-service';
import { BookingService } from '../../services/booking.service';
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: false,
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css',
})
export class AdminDashboardComponent implements OnInit {
  //isDashboardRoute = true;

  totalFlights: number = 0;
  totalUsers: number = 0;
  totalBookings: number = 0;
  totalPayments: number = 0;
  page: number = 1;
  AllBookings: any[] = [];
  

  constructor(
    private flightService: FlightService,
    private userService: userService,
    private bookingService: BookingService,
    private paymentsService: PaymentService,
  ) { }
  
  ngOnInit(): void {
    this.loadDashboardData();
  }
  

  loadDashboardData(): void {
    // Load flight data
    this.flightService.getTotalFlight().subscribe({
      next: (res) => this.totalFlights = res.totalCount,
      error: (err) => console.error('Error loading flights:', err)
    });
    
    // Load user data
    this.userService.getTotalUsers().subscribe({
      next: (res) => this.totalUsers = res.totalCount,
      error: (err) => console.error('Error loading users:', err)
    });
    
    // Load booking data
    this.bookingService.getTotalBookings().subscribe({
      next: (res) => this.totalBookings = res.totalCount,
      error: (err) => console.error('Error loading bookings:', err)
    });
    
    // Load payment data
    this.paymentsService.getTotalPayments().subscribe({
      next: (res) => this.totalPayments = res.totalCount,
      error: (err) => console.error('Error loading payments:', err)
    });

    // Get All bookings
    this.bookingService.getAllBookings().subscribe({
      next: (res) => 
        {
          this.AllBookings = res;
        },
      error: (err) => console.error('Error fetching bookings')
  });


  }
}