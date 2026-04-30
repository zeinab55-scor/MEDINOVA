import { Component } from '@angular/core';
import { Iservice } from '../../Interface/iservice';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
services?:Iservice;
service:Iservice[]=[{id:1,name:"Emergency Care",img:"premium_photo-1681995602372-f37dfb97dc95.jpg",information:"Our emergency department provides immediate and comprehensive medical attention for all urgent and life-threatening situations. Staffed by a highly trained team of doctors, nurses, and paramedics, we ensure that every patient receives rapid assessment, diagnosis, and treatment.",information2:" Our state-of-the-art emergency rooms are fully equipped with advanced life-support systems and monitoring equipment, allowing us to handle everything from severe injuries and accidents to cardiac events and respiratory emergencies.",information3:"With a commitment to 24/7 availability, we prioritize patient safety, quick response times, and high-quality care, making sure that every critical case is managed efficiently and compassionately."},
{id:2,name:"Operation & Surgery",img:"premium_photo-1758204694397-58625f95ae93.jpg",information:"Our hospital offers a wide range of safe and advanced surgical procedures, performed by a team of experienced and specialized surgeons. From routine surgeries to complex operations, we maintain the highest standards of safety and precision. ",information2:"Each surgical procedure is supported by thorough pre-operative assessments, cutting-edge technology in the operating room, and comprehensive post-operative care to ensure optimal recovery. ",information3:" Patient comfort, strict sterilization protocols, and careful monitoring throughout the surgical process make our operation and surgery services both reliable and reassuring for patients and their  families. "},
{id:3,name:"Outdoor Checkup",img:"premium_photo-1681492249148-1ffd08a573b0.jpg",information:"Our outdoor checkup services are designed to provide convenient, efficient, and accurate medical assessments for patients without requiring them to enter the main hospital facility.  ",information2:"Ideal for routine health checkups, follow-up consultations, and preventive screenings, these services are conducted by qualified medical professionals using modern diagnostic equipment. We ensure that every patient receives personalized attention, detailed medical advice, and prompt results, all in a comfortable and accessible environment.  ",information3:"This service allows patients to maintain their health proactively, saving time while still benefiting from expert medical care."},
{id:4,name:"Ambulance Service",img:"premium_photo-1723708841860-5b00cc402a62.jpg",information:"Our hospital provides a fully equipped ambulance service operating 24/7 to ensure patients receive immediate medical attention during emergencies. Our ambulances are staffed with highly trained paramedics and are equipped with advanced life-support systems, oxygen, and essential medical supplies.  ",information2:"Whether it’s for accidents, critical injuries, or urgent medical transfers, our ambulance team ensures rapid and safe transportation to our facility, prioritizing the patient’s safety and well-being at every step. ",information3:" We are committed to delivering fast response times and professional care, making sure every emergency is handled efficiently and with compassion."},
{id:5,name:"Medicine & Pharmacy",img:"photo-1603398938378-e54eab446dde.jpg",information:"Our hospital features a fully stocked pharmacy providing a wide range of essential and specialty medicines. Our certified pharmacists are available to offer professional guidance, ensuring patients receive the right medications and understand their proper usage.   ",information2:" We prioritize safety, accuracy, and convenience, making sure all prescriptions are fulfilled promptly.  From over-the-counter remedies to life-saving medications,",information3:" our pharmacy supports patients and healthcare providers alike, maintaining the highest standards of pharmaceutical care"},
{id:6,name:"Blood Testing",img:"photo-1532187863486-abf9dbad1b69.jpg",information:"Our laboratory provides accurate and comprehensive blood testing services using advanced diagnostic equipment. We offer a wide variety of tests, including routine blood panels, specialized tests, and emergency diagnostics. Our highly trained lab technicians ensure precise and timely results, supporting doctors in making informed medical decisions. With strict quality control and a commitment to patient safety, our blood testing services play a crucial role in monitoring health, diagnosing conditions, and guiding effective treatment plans.",information2:"Our highly trained lab technicians ensure precise and timely results, supporting doctors in making informed medical decisions. With strict quality control and a commitment to patient safety,  ",information3:"our blood testing services play a crucial role in monitoring health, diagnosing conditions, and guiding effective treatment plans."},

]
constructor(private route: ActivatedRoute){}

 ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.services = this.service.find(s => s.id === id);
  }
}
