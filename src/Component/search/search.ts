import { Component,HostListener } from '@angular/core';
import { Idoctors } from '../../Interface/idoctors';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
doctorList:Idoctors[];
doctorList2:Idoctors[];
showmore:boolean=false;
showBackToTop: boolean = false;
constructor(){
  this.doctorList=[{img:"team-1.jpg",name:"Samei Mourad",specialty:"General Surgeon Specialist",info:"Doctor Samei is an experienced general surgeon specializing in a wide range of surgical procedures for adults and children."},
    {img:"team-2.jpg",name:"Nabeil Samei",specialty:"Pediatrics Specialist",info:"Doctor Nabeil is a highly skilled pediatrician dedicated to providing compassionate care for children from newborns to adolescents."},
    {img:"team-3.jpg",name:"Aya Mourad",specialty:"General Surgeon Specialist",info:"Doctor Aya  is an experienced general surgeon specializing in a wide range of surgical procedures for adults and children."},
    {img:"photo-1622253692010-333f2da6031d.jpg",name:"Maykeil Henary",specialty:"Cardiologist  ",info:"Our cardiologist specializes in diagnosing and treating heart conditions, helping patients maintain a healthy"},
    {img:"photo-1622902046580-2b47f47f5471.jpg",name:"Jak Leyon",specialty:"Orthopedic ",info:"Specialist in bone and joint health, offering treatments to maintain mobility and prevent injuries."},
 {img:"premium_photo-1661766718556-13c2efac1388.jpg",name:"Emy Jon",specialty:"Gynecologist  ",info:"Providing comprehensive care for women’s health, from routine checkups to specialized treatments."},
  ]
this.doctorList2=[  
    {img:"premium_photo-1658506671316-0b293df7c72b.jpg",name:"Jon Gondar",specialty:"Endocrinologist",info:"Expert in managing hormonal and metabolic disorders, including diabetes, thyroid, and other endocrine conditions"},
    {img:"premium_photo-1681967035389-84aabd80cb1e.jpg",name:"Batsey Lorian",specialty:"Pulmonologist",info:"Specialist in lung health, helping patients manage asthma, COPD, and other respiratory conditions."},]

}
showcards(){
  this.showmore = ! this.showmore;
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
