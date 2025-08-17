import { Component, OnInit } from '@angular/core';
import { FlightService } from '../../services/flight-service';
import Swal from 'sweetalert2';
import { NgForm } from '@angular/forms';


@Component({
  selector: 'app-manage-flights',
  standalone: false,
  templateUrl: './manage-flights.component.html',
  styleUrl: './manage-flights.component.css'
})
export class ManageFlightsComponent implements OnInit{
  page: number = 1;
  flights : any[] = [];
  currentFlight: any = this.getEmptyFlight();
  isEdit: boolean = false;
  private nextId: number = 1;
  searchText: string = '';

  
 
  constructor(private flightService: FlightService) { }

  ngOnInit(): void {
    this.flightService.getAllFlights().subscribe((response) => this.flights = response);
  }

  isFutureDate(dateStr: string): boolean {
    const now = new Date();
    const departureDate = new Date(dateStr);
    return departureDate > now;
  }


  deleteFlight(id: number) {
    Swal.fire({
                title: 'Deleting...',
                allowOutsideClick: false,
                allowEscapeKey: false,
                didOpen: () => {
                  Swal.showLoading();
                }
              });
        this.flightService.deleteFlight(id).subscribe(
        {
          next: response => 
          {
          Swal.fire({
            title: "Deleted!",
            text : response.message,
            icon: "error",
            draggable: true
          });
          this.refreshPage();
        },
        error: err =>
        {
          Swal.fire({
            title: "Deleted!",
            text : err.message,
            icon: "error",
            draggable: true
          });
        }
  });
   
  }
  trackByFlightId(index: number, flight: any): number {
    return flight.flightID;
  }

  resetForm(form?: NgForm): void {
    this.currentFlight = this.getEmptyFlight();
    this.isEdit = false;
    if (form) {
      form.resetForm();
    }
  }

  editFlight(flight: any): void {
    this.currentFlight = { ...flight, availableseats : 180};
    this.isEdit = true; 
  }

  saveFlight(form?: NgForm): void {
    if (!form || form.valid) {
      if (this.isEdit) {
  
        Swal.fire({
          title: 'Processing...',
          allowOutsideClick: false,
          allowEscapeKey: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });
        this.flightService.editFlight(this.currentFlight.flightID, this.currentFlight).subscribe(
          {
            next: response =>
            {
              Swal.fire({
                title: "Updated!",
                text : response.message,
                icon: "success",
                draggable: true
              });
              this.refreshPage();

            },
            error : err =>
            {

              Swal.fire(
                {
                  title: "Error!",
                  text : err.message,
                  icon: "error",
                  draggable: true
                }
              )
            }
          }
        )


      } else {
       
        const { flightID, ...newFlight } = {...this.currentFlight};
        Swal.fire({
          title: 'Adding...',
          allowOutsideClick: false,
          allowEscapeKey: false,
          didOpen: () => {
            Swal.showLoading();
          }
        });
          this.flightService.addNewFlight(newFlight).subscribe(
          {
            next: response => {
              Swal.fire({
                title: "Added!",
                text : response.message,
                icon: "success",
                draggable: true
              });
              this.refreshPage();
            },
            error : err => 
              {
                Swal.fire({
                  title: "Error!",
                  text : err.message,
                  icon: "error",
                  draggable: true
                });
              }

          }
         
        )
      }
      this.closeModal();
      this.resetForm(form);
    }
  }

 

  private getEmptyFlight(): any {
    return {
      flightID: 0,
      flightNumber: '',
      airlineName: '',
      sourceCity: '',
      destinationCity: '',
      departureDateTime: '',
      arrivalDateTime: '',
      availableseats: 0
    };
  }

  private closeModal(): void {
    const modal = document.getElementById('flightModal');
    if (modal) {
      const bootstrapModal = (window as any).bootstrap.Modal.getInstance(modal);
      if (bootstrapModal) {
        bootstrapModal.hide();
      }
    }
  }

  refreshPage()
  {
    this.flightService.getAllFlights().subscribe((response) => this.flights = response);
  }


}
