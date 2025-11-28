import { Component } from '@angular/core';
import { MyserviceService } from '../myservice.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-userregister',
  imports: [FormsModule],
  standalone:true,
  templateUrl: './userregister.component.html',
  styleUrl: './userregister.component.css'
})
export class UserregisterComponent {
userData={name:'',age:0,addr:'',email:'',uname:'',password:''};
selectedFile:File | null=null;
RegResponse:string='';

constructor(public rest:MyserviceService){}
ngOnInit():void{
}
adduserData():void{
  if(this.selectedFile){
    this.rest.createUser(this.userData,this.selectedFile).subscribe(Response =>{
      this.RegResponse=Response.message;
    });
  }
}
onfileselected(event:any):void{
  this.selectedFile=event.target.files[0];
}
}
