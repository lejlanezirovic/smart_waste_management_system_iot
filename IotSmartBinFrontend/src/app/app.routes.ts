import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { AllBins } from './pages/all-bins/all-bins';
import { Map } from './pages/map/map';
import { Notifications } from './pages/notifications/notifications';

export const routes: Routes = [
    {path:'', redirectTo:'/dashboard',pathMatch:'full'},//pocetna zbog redirect to
    {path:'dashboard',component:Dashboard},
    {path:'map', component:Map},
    {path:'bins',component:AllBins },
    {path:'notifications', component:Notifications},
];
