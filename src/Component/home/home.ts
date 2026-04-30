import { Component, ViewChild, ElementRef, OnInit, OnDestroy,HostListener } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { Iservices } from '../../Interface/iservices';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [RouterLink,FormsModule,NgFor],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home   {
  servicesList: Iservices[];
username:string="";
usermail:string="";
selectdep:string="";
  selectdoc:string="";
  data:number=0;
  time:string="";
 isLoggedIn: boolean = false;
  currentUser: any = null;
 
showBackToTop: boolean = false;
 

  constructor(private router: Router) {
    this.servicesList=[{id:1,icons:'<i class="fa fa-2x fa-user-md"></i>',name:"Emergency Care",information:"Our emergency department provides immediate medical attention for urgent and life-threatening conditions. Our team is available 24/7."},
 {id:2, icons:'<i class="fa fa-2x fa-procedures"></i>', name:"Operation & Surgery", information:"We provide safe and advanced surgical procedures performed by expert surgeons.Each surgical procedure is supported by thorough pre-operative assessments,"}  ,
     {id:3, icons:'<i class="fa fa-2x fa-stethoscope"></i>', name:"Outdoor Checkup", information:"Quick and convenient outdoor checkups for basic medical assessment.We ensure that every patient receives personalized attention, detailed medical advice"},
    {id:4, icons:'<i class="fa fa-2x fa-ambulance"></i>', name:"Ambulance Service", information:"24/7 ambulance service with trained paramedics.our ambulance team ensures rapid and safe transportation to our facility, prioritizing the patient’s safety at every step."},
    {id:5, icons:'<i class="fa fa-2x fa-pills"></i>', name:"Medicine & Pharmacy", information:"Fully stocked pharmacy with certified pharmacists.We prioritize safety, accuracy, and convenience, making sure all prescriptions are fulfilled promptly."},
   {id:6, icons:'<i class="fa fa-2x fa-microscope"></i>', name:"Blood Testing", information:"Accurate blood testing with advanced lab equipment.Our highly trained lab technicians ensure precise and timely results, supporting doctors in making informed medical decisions."}


    ]
  }
showDetails(service: {id:number, icons:string, name:string, information:string}) {
    this.router.navigate(['/details', service.id]);
  } 
 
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


