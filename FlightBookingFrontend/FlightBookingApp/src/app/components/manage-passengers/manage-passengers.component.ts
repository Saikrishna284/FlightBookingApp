import { Component } from '@angular/core';
import { PassengerService } from '../../services/passenger.service';
import { response } from 'express';
import { error } from 'console';

@Component({
  selector: 'app-manage-passengers',
  standalone: false,
  templateUrl: './manage-passengers.component.html',
  styleUrl: './manage-passengers.component.css'
})
export class ManagePassengersComponent {
 page: number = 1;
 passengers:any[] = [];
 searchText: string = '';
 flightId : string = '';

  constructor(private passengerService: PassengerService) { }

 getPassengers(Id: string)
 {
    this.passengerService.getPassengersByFlightId(Id).subscribe(response =>
    {
      this.passengers = response;
    },
    error =>
    {
      console.error(error);
    }
    )
 }



}
