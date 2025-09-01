import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog',
  standalone:true,
  imports: [RouterModule,CommonModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css'
})
export class Blog {
 
  blogs = [
    {
      id:1,
      img: '/blog-img-1.jpg',
      title: ' Simple Habits to Live Green',
      text: 'Start with the small stuff—reusable bags, compost bins, mindful electricity use—and build a lifestyle that matters.',
      
    },
    {
      id:2,
      img: 'blog-img-2.jpg',
      title: 'Eco-Friendly Home Hacks',
      text: 'Discover clever, low-cost changes for your home that conserve energy and reduce waste.',
      
    },
    {
      id:3,
      img: 'blog-img-3.jpg',
      title: 'Sustainable Travel Tips',
      text: 'Fly less, walk more. Plan journeys that support local, conserve resources, and protect nature.',
      
    },
    {
      id:4,
      img: '/blog-img-4.jpg',
      title: 'Mastering the Art of Recycling',
      text: 'Confused about what goes where? This guide simplifies recycling like never before.',
      
    },
    {
      id:5,
      img: 'blog-img-5.jpg',
      title: 'Starting Your Own Eco Garden',
      text: 'From balcony pots to backyard jungles, here’s how to grow your green patch the sustainable way.',
      
    },
    { id:6,
      img: '/blog-img-6.png',
      title: 'Green Fashion Choices',
      text: 'Sustainability meets style—how to make fashion-forward choices that don’t harm the Earth.',
      
    }
  ];

constructor(private router: Router){}
 viewDetails(id:number)
 {
  this.router.navigate(['/blog',id]);
 }


}
