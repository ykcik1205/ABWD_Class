import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { About } from './about/about';
import { Listproduct1 } from './listproduct1/listproduct1';
import { Listproduct2 } from './listproduct2/listproduct2';
import { Listproduct3 } from './listproduct3/listproduct3';
import { PagenotFound } from './pagenot-found/pagenot-found';
import { Listcustomer } from './listcustomer/listcustomer';
import { Customerdetail } from './customerdetail/customerdetail';
import { ListcustomerService } from './listcustomer-service/listcustomer-service';
import { ListcustomerHTTPService } from './listcustomer-httpservice/listcustomer-httpservice';

const routes: Routes = [
  { path: "introduction", component: About },
  { path: "product1", component: Listproduct1 },
  { path: "product2", component: Listproduct2 },
  { path: "product3", component: Listproduct3 },
  { path: "list-customer", component: Listcustomer },
  { path: "list-customer/:id", component: Customerdetail },
  { path: "list-customer-service", component: ListcustomerService },
  { path: "list-customer-service/:id", component: Customerdetail },
  { path: "list-customer-http-service", component: ListcustomerHTTPService },
  { path: "list-customer-http-service/:id", component: Customerdetail },
  { path: "not-found", component: PagenotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
