import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details implements OnInit {
  product: any;

  blog_details = [
    {
      id: 1,
      label: 'Blog',
      title: 'Simple Habits to Live Green',
      intro: 'Start with the small stuff—reusable bags, compost bins, mindful electricity use—and build a lifestyle that matters.',
      date: 'July 26, 2025',
      author: 'Eco Tracker Team',
      image: '/blog-details1.jpeg',
      backButtonText: ' ← Go to Main Blog',
      content: [
        {
          subtitle: 'Introduction',
          text: `Living green doesn't require a total lifestyle overhaul. It’s about making mindful, incremental shifts that align with a more sustainable world.`
        },
        {
          subtitle: '1. Embrace Reusables — Ditch Single Use',
          text: `Say goodbye to plastic cutlery, paper towels, and disposable cups. Invest in reusable alternatives.`
        },
        {
          subtitle: '2. Start Composting at Home',
          text: `Turn your kitchen waste into nutrient-rich compost.`
        },
        {
          subtitle: '3. Conserve Electricity with Awareness',
          text: `Energy-saving means being conscious. Unplug devices and switch to LED bulbs.`
        },
        {
          subtitle: '4. Shop Local and Mindfully',
          text: `Before shopping globally, check your local markets.`
        },
        {
          subtitle: '5. Water Wisely',
          text: `Fix leaks and install low-flow showerheads.`
        },
        {
          subtitle: '6. Go Green with Transportation',
          text: `Carpool, bike, or use public transport.`
        },
        {
          subtitle: '7. Declutter Sustainably',
          text: `Donate reusable items, recycle electronics.`
        },
        {
          subtitle: 'Conclusion',
          text: `Going green isn’t about perfection. It’s about progression.`
        }
      ]
    },
    {
      id: 2,
      label: 'Blog',
      title: 'Eco-Friendly Home Hacks',
      intro: 'Discover clever, low-cost changes for your home that conserve energy and reduce waste.',
      date: 'July 27, 2025',
      author: 'Eco Tracker Team',
      image: '/blog-details2.jpg',
      backButtonText: ' ← Go to Main Blog',
      content: [
        { subtitle: 'Introduction', text: `You don’t need a solar-powered mansion to be eco-friendly.` },
        { subtitle: '1. Switch to Natural Cleaners', text: `Use vinegar, baking soda, lemon juice.` },
        { subtitle: '2. Maximize Natural Light', text: `Open curtains and use mirrors.` },
        { subtitle: '3. Improve Air Quality with Indoor Plants', text: `Use Snake Plants, Peace Lilies.` },
        { subtitle: '4. Upcycle Instead of Tossing', text: `Turn jars into decor.` },
        { subtitle: '5. Save Water Smartly', text: `Install low-flow nozzles.` },
        { subtitle: '6. Choose Sustainable Decor', text: `Use recycled wood and natural fibers.` },
        { subtitle: '7. Declutter Consciously', text: `Organize and donate.` },
        { subtitle: 'Conclusion', text: `Small changes make big impacts.` }
      ]
    },
    {
      id: 3,
      label: 'Blog',
      title: 'Zero-Waste Lifestyle',
      intro: 'Minimize waste. Maximize sustainability. Adopt the 5 R’s: Refuse, Reduce, Reuse, Recycle, and Rot.',
      date: 'July 27, 2025',
      author: 'Eco Tracker Team',
      image: '/blog-details3.jpg',
      backButtonText: ' ← Go to Main Blog',
      content: [
        { subtitle: 'Introduction', text: `Zero-waste is a mindset shift toward sustainability.` },
        { subtitle: '1. Refuse the Unnecessary', text: `Decline single-use items and impulse buys.` },
        { subtitle: '2. Reduce Your Waste Footprint', text: `Simplify and choose quality.` },
        { subtitle: '3. Reuse and Reimagine', text: `Opt for reusable containers.` },
        { subtitle: '4. Recycle Responsibly', text: `Learn your local rules.` },
        { subtitle: '5. Rot – Compost What’s Left', text: `Composting is nature’s way of recycling.` },
        { subtitle: 'Conclusion', text: `Every small change leads to a sustainable tomorrow.` }
      ]
    },
    {
      id: 4,
      label: 'Blog',
      title: 'Mastering the Art of Recycling',
      intro: 'Recycling isn’t just about tossing plastic in a bin — it’s about understanding the full lifecycle of materials.',
      date: 'July 28, 2025',
      author: 'Eco Tracker Team',
      image: '/blog-details4.webp',
      backButtonText: ' ← Go to Main Blog',
      content: [
        { subtitle: 'Introduction', text: `Recycling is a key pillar of environmental responsibility.` },
        { subtitle: '1. Understand What Can Be Recycled', text: `Know your local guidelines.` },
        { subtitle: '2. Clean Before You Toss', text: `Rinse containers to avoid contamination.` },
        { subtitle: '3. Sort Materials Properly', text: `Separate materials for better recycling.` },
        { subtitle: '4. Avoid Wishcycling', text: `Only recycle items that are accepted.` },
        { subtitle: '5. Reduce Before You Recycle', text: `Opt for reusables and consume less.` },
        { subtitle: 'Conclusion', text: `Recycling well is part of sustainability.` }
      ]
    },
    {
      id: 5,
      label: 'Blog',
      title: 'Starting Your Own Eco Garden',
      intro: 'An eco garden is more than a patch of greenery — it’s a conscious act of cultivating life in harmony with nature.',
      date: 'July 29, 2025',
      author: 'Eco Tracker Team',
      image: '/blog-details5.avif',
      backButtonText: ' ← Go to Main Blog',
      content: [
        { subtitle: 'Introduction', text: `Eco gardening connects you with nature and food.` },
        { subtitle: '1. Choose Native and Seasonal Plants', text: `These require less maintenance.` },
        { subtitle: '2. Compost for Natural Fertilizer', text: `Recycle kitchen waste for soil health.` },
        { subtitle: '3. Use Rainwater and Mulching', text: `Reduce water use and prevent weed growth.` },
        { subtitle: '4. Avoid Chemical Pesticides', text: `Go natural with neem or garlic spray.` },
        { subtitle: '5. Promote Pollinators', text: `Plant flowers for bees and butterflies.` },
        { subtitle: 'Conclusion', text: `Eco gardens build sustainability at home.` }
      ]
    },
    {
      id: 6,
      label: 'Blog',
      title: 'Green Fashion Choices',
      intro: 'Fashion doesn’t have to cost the planet. With conscious choices, your wardrobe can reflect your style and sustainability.',
      date: 'July 30, 2025',
      author: 'Eco Tracker Team',
      image: '/blog-details6.jpg',
      backButtonText: ' ← Go to Main Blog',
      content: [
        { subtitle: 'Introduction', text: `Green fashion focuses on ethical and sustainable choices.` },
        { subtitle: '1. Buy Less, Choose Well', text: `Quality over quantity.` },
        { subtitle: '2. Embrace Second-Hand & Thrift', text: `Extend garment life.` },
        { subtitle: '3. Support Sustainable Brands', text: `Look for ethical certifications.` },
        { subtitle: '4. Choose Natural & Organic Fabrics', text: `Go for cotton, hemp, linen.` },
        { subtitle: '5. Recycle or Repurpose Old Clothes', text: `Reuse or donate.` },
        { subtitle: 'Conclusion', text: `Fashion can be beautiful and sustainable.` }
      ]
    }
  ];

  
  filteredBlogs: { id: number; label: string; title: string; intro: string; date: string; author: string; image: string; backButtonText: string; content: { subtitle: string; text: string; }[]; }[] | undefined;


  constructor(private route: ActivatedRoute,private router:Router) {}

 ngOnInit(): void {
    // Listen to route parameter changes so it updates on navigation
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.product = this.blog_details.find(item => item.id === id) || null;
      this.updateFilteredBlogs();
    });
  }

  private updateFilteredBlogs(): void {
    if (!this.product) {
      this.filteredBlogs = [];
      return;
    }

    this.filteredBlogs = this.blog_details
      .filter(blog => blog.id !== this.product.id) // exclude current blog
      .slice(0, 4); // only first 4
  }

  goToBlog(id: number)
  {
    this.router.navigate(['/blog', id]);
  }
}
