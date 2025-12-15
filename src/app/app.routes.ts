import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Contact } from './Pages/contact/contact';
import { Card } from './card/card';
import { Home } from './home/home';
import { Aerospace } from './aerospace/aerospace';
import { Locomotive } from './locomotive/locomotive';
import { Insurance } from './insurance/insurance';
import { Devops } from './devops/devops';
import { Cybersec } from './cybersec/cybersec';
import { Dataengineering } from './dataengineering/dataengineering';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, 
  { path: 'contact', component: Contact }
  ,{ path: 'business', component: Card }
  ,{ path: 'home', component: Home }
  ,{ path: 'Aerospace', component: Aerospace }
  ,{path:'Locomotive',component:Locomotive}
  ,{path:'Insurance',component:Insurance}
  ,{path:'Devops',component:Devops}
,{path:'Cybersec',component:Cybersec}
,{path:'Dataengineering',component:Dataengineering}
];
