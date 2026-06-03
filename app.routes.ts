import { LandingPageComponent } from './pages/landing-page/landing-page';
import { HomePageComponent } from './pages/home-page/home-page';
import { LoginPageComponent } from './pages/login-page/login-page';
import {  Routes } from '@angular/router';
import { LocationSelectionPage } from './pages/location-selection-page/location-selection-page';
import { CreateAccountComponent } from './pages/create-account/create-account';
import { HouseSearchPageComponent } from './pages/house-search-page/house-search-page';
import { HouseDetailsComponent } from './pages/house-details/house-details';
import { HousePaymentComponent } from './pages/house-payment/house-payment';
import { HostelSearchComponent } from './pages/hostel-search/hostel-search';
import { HostelOptionsComponent } from './pages/hostel-options/hostel-options';
import { HostelDetailsComponent } from './pages/hostel-details/hostel-details';
import { HostelPaymentComponent } from './pages/hostel-payment/hostel-payment';
import { Component } from '@angular/core';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { IncomeExpenseTableComponent } from './pages/income-expense-table/income-expense-table';
import { ReportComponent } from './pages/report/report';
import { BudgetSettingsComponent } from './pages/budget-settings/budget-settings';
import { ChartsComponent } from './pages/charts/charts';
import { NotificationComponent } from './pages/notification/notification';


export const routes: Routes = [
  { path: '', component: LandingPageComponent },
  { path: 'home', component: HomePageComponent },
  { path: 'login', component: LoginPageComponent },
  {path:'houses', component:LocationSelectionPage},
  { path: 'create-account', component: CreateAccountComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
   { path: 'house-search', component: HouseSearchPageComponent },
   { path: 'house-details/:id', component: HouseDetailsComponent },
   { path: 'payment/:id', component: HousePaymentComponent },
   { path: 'hostels', component: HostelSearchComponent },
   {path: 'hostelOptions', component: HostelOptionsComponent} , // <-- new route for hostel options page
   {path:'hostel-details/:id', component:HostelDetailsComponent},// <-- new route for hostel details page
   {path: 'hostel-payment/:id', component: HostelPaymentComponent}, // <-- new route for hostel payment page
   {path:'expense',component:DashboardComponent},
   {path:'income-expense',component:IncomeExpenseTableComponent},
   {path:'reports', component: ReportComponent},
   {path:'settings',component: BudgetSettingsComponent},
   {path:'charts', component:ChartsComponent},
   {path:'notifications', component:NotificationComponent}
];
  