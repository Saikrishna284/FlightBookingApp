import { Component, OnInit } from '@angular/core';
import { FlightService } from '../../services/flight-service';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-flight-search',
  standalone: false,
  templateUrl: './flight-search.component.html',
  styleUrl: './flight-search.component.css'
})
export class FlightSearchComponent implements OnInit{
exception : string = '';
source : string = '';
destination : string = '';
departDate : string = '';
minDate: string = new Date().toISOString().split('T')[0];
cities : string[] = [
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Hyderabad",
  "Ahmedabad",
  "Goa",
  "Chennai",
  "Kolkata",
  "Pune",
  "Jaipur",
  "Lucknow",
  "Kanpur",
  "Nagpur",
  "Indore",
  "Bhopal",
  "Visakhapatnam",
  "Patna",
  "Vadodara",
  "Ghaziabad",
  "Ludhiana",
  "Agra",
  "Nashik",
  "Faridabad",
  "Meerut",
  "Rajkot",
  "Varanasi",
  "Srinagar",
  "Amritsar",
  "Ranchi",
  "Guwahati",
  "Chandigarh",
  "Mysuru",
  "Jodhpur",
  "Raipur",
  "Coimbatore",
  "Gwalior",
  "Vijayawada",
  "Jabalpur",
  "Madurai",
  "Dehradun",
  "Noida",
  "Aurangabad",
  "Allahabad",
  "Hubli",
  "Solapur",
  "Jamshedpur",
  "Udaipur",
  "Shillong",
  "Kochi",
  "Trivandrum"
];

searchResults : any[] = [];
isAuthenticated: boolean = false;

constructor(private flightService : FlightService, private router : Router, private authService: AuthService) { }

ngOnInit(): void {
  this.isAuthenticated = this.authService.isLoggedIn();
}

searchFlights()
{
  this.searchResults = [];
  this.flightService.searchFlights(this.source, this.destination, this.departDate).subscribe(
  {
    next:(response) => {
     
      this.searchResults = response;
    },
    error:(err) => {
      console.log(err.error?.message);
      this.exception = err.error?.message;
    }
  }
  )
}
searchCity = (text$: Observable<string>) =>
  text$.pipe(
    debounceTime(200),
    distinctUntilChanged(),
    map(term => term.length < 1 ? []
      : this.cities.filter(v => v.toLowerCase().includes(term.toLowerCase())).slice(0, 5))
  );

formatter = (result: string) => result;

onBook(flightID:string):void
{
  if(!this.authService.isLoggedIn())
  {
    this.authService.setRedirectUrl(`/book/${flightID}`);
    this.router.navigate(['/login']);
  }
  else
  {
    this.router.navigate(['/book',flightID]);

  }
   
}


  
}
