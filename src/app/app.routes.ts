import { Routes } from '@angular/router';
import { UserregisterComponent } from './userregister/userregister.component';
import { LoginComponent } from './login/login.component';
import { UserprofileComponent } from './userprofile/userprofile.component';

export const routes: Routes = [
    {path:'',component:UserregisterComponent},
   {path:'login',component:LoginComponent},
   {path:'userreg',component:UserregisterComponent},
 {path:'userprofile/:id',component:UserprofileComponent}
];
