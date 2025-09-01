import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterModule,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

timelineSteps = [
    {
      icon: '🌱',
      title: 'Step 1: Awareness Awakens',
      description: 'You realize the planet needs action. It\'s not just about change — it\'s about responsibility. Every action, big or small, leaves a mark.'
    },
    {
      icon: '📊',
      title: 'Step 2: Measure What Matters',
      description: 'With EcoTracker, you analyze your carbon footprint — from daily travel to food choices. Knowing your impact is the first move toward reducing it.'
    },
    {
      icon: '🔧',
      title: 'Step 3: Small Tweaks, Big Shifts',
      description: 'You start with reusable bags, shorter showers, mindful energy use. These micro-habits evolve into a lifestyle that reflects your eco-values.'
    },
    {
      icon: '📈',
      title: 'Step 4: Track. Improve. Repeat.',
      description: 'You see the numbers drop — carbon saved, trees planted, plastic avoided. EcoTracker turns progress into a story you can share and be proud of.'
    },
    {
      icon: '🌟',
      title: 'Step 5: Become a Green Influencer',
      description: 'You\'re now part of a movement — inspiring friends, influencing change, and shaping a planet-first community. One voice becomes many. 🌐'
    }
  ];

  // Testimonials (dynamic)
  reviews = [
    {
      image: 'PubReview1.jpg',
      name: 'Priya Deshmukh',
      location: 'Pune',
      rating: 4,
      feedback: 'EcoTracker made me realize how much small changes in my home lighting saved both money and emissions!'
    },
    {
      image: 'PubReview2.jpg',
      name: 'Rajat Verma',
      location: 'Delhi',
      rating: 5,
      feedback: 'Tracking my carbon footprint changed the way I travel. Now I choose biking over driving!'
    },
    {
      image: 'PubReview3a.jpg',
      name: 'Sneha Kulkarni',
      location: 'Bengaluru',
      rating: 4,
      feedback: 'The personalized tips from EcoTracker helped me reduce waste in my kitchen by 40%.'
    }
  ];



}
