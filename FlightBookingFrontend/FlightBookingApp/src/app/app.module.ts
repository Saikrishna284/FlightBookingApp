import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FlightSearchComponent } from './components/flight-search/flight-search.component';
import { HeaderComponent } from './components/header/header.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, provideHttpClient, withInterceptors } from '@angular/common/http';
import { TimeDiffPipe } from './pipes/time-diff.pipe';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { LoginComponent } from './components/login/login.component';
import { tokenInterceptor } from './services/token.interceptor';
import { RegisterComponent } from './components/register/register.component';
import { BookComponent } from './components/book/book.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { ProfileComponent } from './components/profile/profile.component';
import { PaymentComponent } from './components/payment/payment.component';
import { MyBookingsComponent } from './components/my-bookings/my-bookings.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { AdminSidebarComponent } from './components/admin-sidebar/admin-sidebar.component';
import { AdminHeaderComponent } from './components/admin-header/admin-header.component';
import { ManageFlightsComponent } from './components/manage-flights/manage-flights.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { ManageUsersComponent } from './components/manage-users/manage-users.component';
import { ManagePaymentsComponent } from './components/manage-payments/manage-payments.component';
import { ManageBookingsComponent } from './components/manage-bookings/manage-bookings.component';
import { FilterPipe } from './pipes/filter.pipe';
import { ManagePassengersComponent } from './components/manage-passengers/manage-passengers.component';





@NgModule({
  declarations: [
    AppComponent,
    FlightSearchComponent,
    HeaderComponent,
    TimeDiffPipe,
    LoginComponent,
    RegisterComponent,
    BookComponent,
    PageNotFoundComponent,
    ProfileComponent,
    PaymentComponent,
    MyBookingsComponent,
    AdminDashboardComponent,
    AdminSidebarComponent,
    AdminHeaderComponent,
    ManageFlightsComponent,
    ManageUsersComponent,
    ManagePaymentsComponent,
    ManageBookingsComponent,
    FilterPipe,
    ManagePassengersComponent

  
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgbModule,
    NgxPaginationModule
  ],
  providers: [
    //provideClientHydration(withEventReplay())
    provideHttpClient(withInterceptors([tokenInterceptor]))
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
