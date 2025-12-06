import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

interface ProjectInfo {
  name: string;
  title: string;
  subtitle: string;
  type: string;
  md5: string;
  sha256: string;
  email: string;
  faq: Array<{ question: string; answer: string }>;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatChipsModule, MatIconModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  projectInfo: ProjectInfo = {
    name: 'Angular Learning Journey',
    title: 'From Zero to Interview-Ready',
    subtitle: 'A Post-AI Era Learning Experience',
    type: 'rsa',
    md5: 'MD:5E:DD:6F:42:3C:F1:0A:BF:13:93:3A:1F:AF:95',
    sha256: 'SHA256:fN:80:01:42:9A:7C:45:8A:10:C5:51:87:A6:7b:60:81',
    email: 'contact@angular-project.dev',
    faq: [
      {
        question: 'What was this project originally?',
        answer: 'This started as a basic proof-of-concept Angular 15 project created before the AI era. It was a simple learning exercise to understand Angular fundamentals from scratch.'
      },
      {
        question: 'How did the project evolve?',
        answer: 'The project was completely transformed and upgraded to Angular 21 (the latest version) with AI assistance. All technologies were updated to their latest versions, architecture modernized to standalone components, and best practices applied throughout.'
      },
      {
        question: 'What was the learning journey?',
        answer: 'Started from zero Angular knowledge, built a basic Angular 15 app pre-AI era, then leveraged AI tools in the post-AI era to learn modern patterns, upgrade to Angular 21, implement signals, adopt new control flow syntax, and apply industry best practices.'
      },
      {
        question: 'What makes this interview-ready?',
        answer: 'The project demonstrates comprehensive knowledge of modern Angular (21), TypeScript 5.9, standalone architecture, signals for reactive state, Material Design 3, lazy loading, responsive design, zero vulnerabilities, and clean code practices.'
      },
      {
        question: 'How was AI used in learning?',
        answer: 'AI accelerated the learning process by providing instant explanations, code reviews, modernization guidance, debugging help, and exposure to latest best practices - transforming months of learning into focused, practical experience.'
      }
    ]
  };

  skills = [
    'Angular 21',
    'TypeScript 5.9',
    'RxJS',
    'Material Design 3',
    'Responsive Design',
    'Standalone Components',
    'Signals',
    'ESBuild',
    'Lazy Loading',
    'AI-Assisted Development'
  ];
}
