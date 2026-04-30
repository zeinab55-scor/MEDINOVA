import { NgFor } from '@angular/common';
import { Component,HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-appointment',
  imports: [FormsModule, NgFor, RouterLink],
  templateUrl: './appointment.html',
  styleUrl: './appointment.css',
})
export class Appointment {
username:string="";
usermail:string="";
selectdep:string="";
  selectdoc:string="";
  data:number=0;
  time:string="";
 isLoggedIn: boolean = false;
  currentUser: any = null;
showBackToTop: boolean = false;
 ngOnInit():void{
    const user =localStorage.getItem('user');
if (user){
   this.isLoggedIn = true;
      this.currentUser = JSON.parse(user);
    }
    
;}
 loginAndCheck() {
    if (this.usermail && this.username && this.selectdep && this.selectdoc && this.data && this.time) {
      localStorage.setItem('user', JSON.stringify({
        useremail: this.usermail,
        username: this.username
      }));

      this.currentUser = { usermail: this.usermail };
      this.isLoggedIn = true;

     alert(`Hello ${this.username} You booked an Appointment ✔️`);
this.usermail="";
      this.username="";
      this.selectdep="";
      this.selectdoc="";
      this.data=0;
this.time="";
       
    } else {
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
