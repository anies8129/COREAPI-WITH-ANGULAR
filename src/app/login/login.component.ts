import { Component } from '@angular/core';
import { MyserviceService } from '../myservice.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  logData = {uname: '',password:'' };
  loginResponse:string='';
  constructor(public ser:MyserviceService,private router:Router){}  

onLogin(){
  this.ser.login(this.logData).subscribe(response => {
    // this.loginResponse=response.message
    const uid=response?.userid;
    if(uid==undefined)
    {
      this.loginResponse=response.message
    }
    else
    {
      this.router.navigate(['userprofile',uid]);
    }
  },
  (error) => {this.loginResponse=error}
  );
}
}
