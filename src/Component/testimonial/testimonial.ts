import { Component,HostListener } from '@angular/core';

@Component({
  selector: 'app-testimonial',
  imports: [],
  templateUrl: './testimonial.html',
  styleUrl: './testimonial.css',
})
export class Testimonial {
 
showBackToTop: boolean = false;

  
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
