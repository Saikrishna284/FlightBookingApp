import { Component } from '@angular/core';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-manage-bookings',
  standalone: false,
  templateUrl: './manage-bookings.component.html',
  styleUrl: './manage-bookings.component.css'
})
export class ManageBookingsComponent {
  page: number = 1;
  bookings : any[] = [];
  searchText: string = '';
  
    constructor(private bookingService: BookingService) { }
    ngOnInit(): void {
      this.bookingService.getAllBookings().subscribe(response => 
      {
       
        this.bookings = response;
      },
      error => 
      {
        console.error(error);
      }
      )}

}
