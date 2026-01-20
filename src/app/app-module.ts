import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClient, HttpClientModule} from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Ptb2 } from './ptb2/ptb2';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Mybinding } from './mybinding/mybinding';
import { Ptb1 } from './ptb1/ptb1';
import { Learndirective } from './learndirective/learndirective';
import { Listproduct1 } from './listproduct1/listproduct1';
import { Listproduct2 } from './listproduct2/listproduct2';
import { Customer } from './customer/customer';
import { Listproduct3 } from './listproduct3/listproduct3';
import { Exercise18 } from './exercise18/exercise18';
import { About } from './about/about';
import { PagenotFound } from './pagenot-found/pagenot-found';
import { Listcustomer } from './listcustomer/listcustomer';
import { Customerdetail } from './customerdetail/customerdetail';
import { ListcustomerService } from './listcustomer-service/listcustomer-service';
import { ListcustomerHTTPService } from './listcustomer-httpservice/listcustomer-httpservice';
import { Contact } from './contact/contact';
import { Forms } from './forms/forms';
import { FormsReactive } from './forms-reactive/forms-reactive';
import { FakeProduct } from './fake-product/fake-product';
import { FakeProductEx27 } from './fake-product-ex27/fake-product-ex27';

@NgModule({
  declarations: [
    App,
    Ptb2,
    Mybinding,
    Ptb1,
    Learndirective,
    Listproduct1,
    Listproduct2,
    Customer,
    Listproduct3,
    Exercise18,
    About,
    PagenotFound,
    Listcustomer,
    Customerdetail,
    ListcustomerService,
    ListcustomerHTTPService,
    Contact,
    Forms,
    FormsReactive,
    FakeProduct,
    FakeProductEx27
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
