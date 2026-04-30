import { Component,HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
username:string="";
useremail:string="";
subject:string="";
message:string="";
currentuser:any=null;
islogin:boolean=false;
 
showBackToTop: boolean = false;
ngOnInit(){
const user=localStorage.getItem("user");
if(user){
  this.islogin=true;
  this.currentuser=JSON.parse(user);
}
}
loginandcheck(){
  if(this.useremail && this.username && this.subject && this.message){
    localStorage.setItem('user',JSON.stringify({
      username:this.username,
      useremail:this.useremail
    }))
this.currentuser={useremail:this.useremail}
this.islogin=true

alert(`Hello ${this.username} your message was sent`)
this.username="";
this.useremail="";
this.subject="";
this.message="";
  }
else{
   alert('Please enter complete information ❌');
}

}
 @HostListener('window:scroll', [])
  onWindowScroll() {
    // لو عملنا scroll أكثر من 200px يظهر الزرار
    this.showBackToTop = window.scrollY > 200;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.showBackToTop = false; // يختفي لما نرجع لفوق
  }

}
