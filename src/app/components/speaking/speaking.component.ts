import { Component } from '@angular/core';

@Component({
  selector: 'app-speaking',
  standalone: true,
  templateUrl: './speaking.component.html',
  styleUrl: './speaking.component.scss'
})
export class SpeakingComponent {
  engagements = [
    { title: 'Your Infrastructure Has a Story', event: 'OpenInfra Days Kenya · 2026', detail: 'Using Docs-as-Code to make cloud systems understandable.' },
    { title: 'Building Production-Ready Serverless Applications', event: 'Kampala DevOps & Cloud Summit · 2026', detail: 'Engineering lessons beyond “Hello World”.' },
    { title: 'Thinking Like a Cloud Architect', event: 'Cloud Builders Africa · 2026', detail: 'A practical foundation in cloud architecture and decision-making.' },
    { title: 'AWS Networking Fundamentals', event: 'Multimedia University AWS Student Community', detail: 'A beginner masterclass with a guided VPC and EC2 walkthrough.' },
    { title: 'Smart Inventory Assistant', event: 'AWS Community Day Kenya · Pwani Edition', detail: 'A project presentation on building a serverless inventory solution.' }
  ];
}
