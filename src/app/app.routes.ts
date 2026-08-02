import { Routes } from "@angular/router";
import { authGuard } from "./guard/auth.guard";
 
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
 
  { path: 'home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
 
 
  {
    path: 'masters',
    canActivate: [authGuard],
    children: [
      { path: 'vehicle', loadComponent: () => import('./component/veh-list/veh-list.component').then(m => m.VehicleListComponent) }
    ]
  },
 
 /*{
    path: 'transactions',
    canActivate:[authGuard],
    children: [
      { path: 'indent', loadComponent: () => import('./Components/Item-list/item-list.component').then(m => m.ItemListComponent) },
      { path: 'po', loadComponent: () => import('./Components/Item-list/item-list.component').then(m => m.ItemListComponent) },
      { path: 'inward', loadComponent: () => import('./Components/Item-list/item-list.component').then(m => m.ItemListComponent) },
      { path: 'receipt', loadComponent: () => import('./Components/Item-list/item-list.component').then(m => m.ItemListComponent) }
    ]
  },*/
  {
    path: 'exit',
    canActivate:[authGuard],
    children:[
      { path:'logout', loadComponent:() => import('./pages/logout/logout.component').then(m=>m.LogoutComponent)}
    ]
  },
  { path: '**', redirectTo: 'home' }
];
 
 