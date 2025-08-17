import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { FlightSearchComponent } from './components/flight-search/flight-search.component';
import { RegisterComponent } from './components/register/register.component';
import { BookComponent } from './components/book/book.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { ProfileComponent } from './components/profile/profile.component';
import { PaymentComponent } from './components/payment/payment.component';
import { MyBookingsComponent } from './components/my-bookings/my-bookings.component';
import { authGuard } from './guards/auth.guard';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { ManageFlightsComponent } from './components/manage-flights/manage-flights.component';
import { ManageUsersComponent } from './components/manage-users/manage-users.component';
import { roleGuard } from './guards/role.guard';
import { ManagePaymentsComponent } from './components/manage-payments/manage-payments.component';
import { ManageBookingsComponent } from './components/manage-bookings/manage-bookings.component';
import { ManagePassengersComponent } from './components/manage-passengers/manage-passengers.component';


const routes: Routes = [
  {path: '', redirectTo: 'search-flights', pathMatch: 'full'},
  {path: 'search-flights', component: FlightSearchComponent},
  {path: 'login', component: LoginComponent},
  {path : 'register', component: RegisterComponent},
  {path : 'book/:flightID', component : BookComponent, canActivate: [authGuard, roleGuard], data: { requiredRole: 'User' }},
  {path : 'profile', component : ProfileComponent, canActivate: [authGuard]},
  {path : 'payment',  component : PaymentComponent, canActivate: [authGuard, roleGuard], data: { requiredRole: 'User' }},
  {path : 'mybookings', component: MyBookingsComponent, canActivate: [authGuard, roleGuard], data: { requiredRole: 'User' }},
  {path : 'admin', component: AdminDashboardComponent, canActivate: [authGuard, roleGuard], data: { requiredRole: 'Admin' } },
  {path : 'manage-flights', component: ManageFlightsComponent, canActivate: [authGuard, roleGuard],  data: { requiredRole: 'Admin' }},
  {path : 'manage-users', component: ManageUsersComponent, canActivate: [authGuard, roleGuard],  data: { requiredRole: 'Admin' }},
  {path : 'manage-payments', component: ManagePaymentsComponent, canActivate: [authGuard, roleGuard],  data: { requiredRole: 'Admin' }},
  {path : 'manage-bookings', component: ManageBookingsComponent, canActivate: [authGuard, roleGuard],  data: { requiredRole: 'Admin' }},
  {path : 'manage-passengers', component: ManagePassengersComponent, canActivate: [authGuard, roleGuard],  data: { requiredRole: 'Admin' }},
  {path : '**', component : PageNotFoundComponent}
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
