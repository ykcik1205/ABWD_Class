import { Component, OnInit } from '@angular/core';
import { CustomerHttpService } from '../customer-http-service';
import { ICustomerGroup } from '../classes/icustomer';

@Component({
  selector: 'app-exercise18',
  standalone: false,
  templateUrl: './exercise18.html',
  styleUrl: './exercise18.css',
})
export class Exercise18 implements OnInit {
  customers: ICustomerGroup[] = [];
  errMessage: string = '';
  loading = true;

  constructor(private service: CustomerHttpService) {}

  ngOnInit(): void {
    this.service.getCustomers().subscribe({
      next: (data) => {
        console.log('GET customers response:', data);
        this.customers = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('GET customers error:', err);
        this.errMessage = err?.message ?? String(err);
        this.loading = false;
      }
    });
  }
}
