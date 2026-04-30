import { Component,HostListener } from '@angular/core';
import { Blog } from '../../Interface/blog';
 
@Component({
  selector: 'app-bloggrid',
  imports: [],
  templateUrl: './bloggrid.html',
  styleUrl: './bloggrid.css',
})
export class Bloggrid {
bloglist:Blog[];
bloglist2:Blog[];
showMore:boolean=false;
 
showBackToTop: boolean = false;
constructor(){
  this.bloglist=[{img:"blog-1.jpg",header:"Advanced Imaging: Abdominal Scan",content:"Discover how our state-of-the-art imaging technology helps accurately diagnose abdominal conditions and supports effective treatment planning"},
    {img:"blog-2.jpg",header:"Monitoring Your Blood Pressure",content:"Learn practical tips and effective techniques for maintaining healthy blood pressure under the guidance of our experienced medical team"},
    {img:"blog-3.jpg",header:"Access Your Medical Reports Online",content:"Easily access and manage your medical reports anytime, helping ensure better follow-up, continuity of care, and informed medical decisions"},
    {img:"premium_photo-1702598706949-fb0653bd4e52.jpg",header:"Heart Health Check",content:"Discover how regular heart checkups play a vital role in preventing serious conditions and maintaining long-term heart health"},
    {img:"premium_photo-1702599120667-d86c2eb51ada.jpg",header:"Blood Sugar Control",content:"Learn how to manage your blood sugar levels effectively through proper medical care, expert guidance, and healthy lifestyle support"},
    {img:"premium_photo-1665201627357-3dc1e188976a.jpg",header:"Respiratory Health",content:"Discover practical tips to improve lung health and effectively manage breathing problems with professional medical care"},
    {img:"premium_photo-1663040147803-da20827bc8b2.jpg",header:"Mental Health Awareness",content:"Your mental health matters. Receive professional support and compassionate care whenever you need it to maintain overall well-being"},
    {img:"premium_photo-1726873320836-52df61be74da.jpg",header:"Child Healthcare",content:"Providing gentle, compassionate, and trusted medical care for your children to support their health and well-being at every stage of growth"},
    {img:"premium_photo-1726880466207-d85def51628f.jpg",header:"Bone & Joint Care",content:"Keep your bones and joints healthy with expert medical advice, personalized care, and effective strategies for long-term mobility"},
 
  ]
  this.bloglist2=[  {img:"premium_photo-1661779396815-56fe1ca9877c.jpg",header:"Women’s Health",content:"We are committed to providing complete and compassionate healthcare solutions that address women’s unique health needs with professionalism and care"},
    {img:"premium_photo-1661668908629-93e712f0d551.jpg",header:"Laboratory Tests",content:"Accurate laboratory tests designed to support early diagnosis, precise results, and more effective treatment plans"},
    {img:"premium_photo-1723708841860-5b00cc402a62.jpg",header:"Emergency Care",content:"Our 24/7 emergency services are available to provide immediate medical attention and ensure urgent care when you need it most"},]
}
showcards(){
  this.showMore = ! this.showMore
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
