import { Component } from '@angular/core';
import { PaymentService } from '../../services/payment.service';

@Component({
  selector: 'app-manage-payments',
  standalone: false,
  templateUrl: './manage-payments.component.html',
  styleUrl: './manage-payments.component.css'
})
export class ManagePaymentsComponent {
page: number = 1;
payments : any[] = [];
searchText: string = '';

  constructor(private paymentService: PaymentService) { }
  ngOnInit(): void {
    this.paymentService.getAllPaymentDetails().subscribe(response => 
    {
      this.payments = response.reverse();
    },
    error => 
    {
      console.error(error);
    }
    )}

    
}
