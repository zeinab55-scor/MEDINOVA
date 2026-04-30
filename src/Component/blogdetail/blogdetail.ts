import { Component,HostListener } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Iserve } from '../../Interface/iserve';
import { DatePipe, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
 
@Component({
  selector: 'app-blogdetail',
  imports: [RouterLink,NgIf,DatePipe,NgFor,FormsModule],
  templateUrl: './blogdetail.html',
  styleUrls: ['./blogdetail.css'],
  standalone:true
})
export class Blogdetail {
  categoryList:Iserve[];
  today=new Date();
 showmore:boolean=false;
username:string='';
useremail:string='';
web:string='';
comment:string='';
currentuser:any=null;
isLogin:boolean=false;
showBackToTop: boolean = false;

comments = [
  {
    id: 1,
    img:"user.jpg",
    user: 'Mostafa Kamal',
    date: '04 Jan 2026',
    text: '"The hospital provides excellent medical services and the facilities are very clean. I especially appreciated the quick response from the emergency team when I needed help',
    
    reply: '',
    showReply: false,
    showInput: false
  },
  {
    id: 2,
    img:"premium_photo-1671656349322-41de944d259b.jpg",
    user: 'Jon Leyon',
    date: '03 Jan 2026',
    text: '"Highly recommended! The pediatric team is wonderful and treated my child with so much care and attention. We felt very comfortable throughout our visits',
    reply: '',
    showReply: false,
    showInput: false
  },
  {
    id:3,
    img:"photo-1615109398623-88346a601842.jpg",
    user:'Jak Emelyoin',
    date:'02 Jan 2026',
    text:'I had an amazing experience at [Medinova]. The staff were professional and caring, and the doctors took the time to explain everything.',
    reply:'',
    showReply: false,
    showInput: false
    
  }
];
constructor(private router:Router){
this.categoryList=[{name:"> Emergency Care",id:1},
  {name:"> Operation & Surgery",id:2},
{name:"> Outdoor Checkup",id:3},
{name:"> Ambulance Service",id:4},
{name:"> Medicine & Pharmacy",id:5},
{name:"> Blood Testing",id:6},
]
 
}
  showDetails(service: {id:number,  name:string }) {
    this.router.navigate(['/details', service.id]);
  } 
  ngOnInit() {
  const savedReplies = localStorage.getItem('replies');
const user =localStorage.getItem('user');
if(user){
  this.isLogin=true;
this.currentuser=JSON.parse(user)
}
  if (savedReplies) {
    const replies = JSON.parse(savedReplies);

    this.comments.forEach(c => {
      if (replies[c.id]) {
        c.reply = replies[c.id];
        c.showReply = true;
      }
    });
  }
}
 loginandcheckup(){
  if(this.username && this.useremail && this.web && this.comment){
   localStorage.setItem('user',JSON.stringify({
     username:this.username,
   useremail:this.useremail
   }))
this.currentuser ={useremail:this.useremail}
this.isLogin=true;
alert(`Hello ${this.username} Your Comment Was Saved`)
this.username='';
this.useremail='';
this.web='';
this.comment='';
 
  }
  else{
    alert("Please Enter Full Information")
  }

 }

sendReply(comment: any, input: HTMLInputElement) {
  comment.reply = input.value;
  comment.showReply = true;
  comment.showInput = false;
  input.value = '';

  const savedReplies = localStorage.getItem('replies');
  const replies = savedReplies ? JSON.parse(savedReplies) : {};

  replies[comment.id] = comment.reply;

  localStorage.setItem('replies', JSON.stringify(replies));
}

deleteReply(comment: any) {
  const savedReplies = localStorage.getItem('replies');
  if (!savedReplies) return;

  const replies = JSON.parse(savedReplies);
  delete replies[comment.id];

  localStorage.setItem('replies', JSON.stringify(replies));

  comment.reply = '';
  comment.showReply = false;
}
ReadMore(){
  this.showmore =! this.showmore;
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
