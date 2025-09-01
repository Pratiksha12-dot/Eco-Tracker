import { CommonModule } from '@angular/common';
import { LocalizedString } from '@angular/compiler';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-view-all-tips',
  imports: [RouterModule,CommonModule],
  templateUrl: './view-all-tips.html',
  styleUrl: './view-all-tips.css'
})
export class ViewAllTips {
allTips = [
  {
    imageurl: '/ViewAllTips/ledbulb.webp',
    title: 'Use LED Bulbs',
    description: 'Save up to 80% energy with longer-lasting LED lighting.',
    details: 'LEDs reduce greenhouse gas emissions and your electricity bill.'
  },
  {
    imageurl: '/ViewAllTips/publictp.avif',
    title: ' Take Public Transit',
    description: 'Reduce personal carbon footprint with shared rides..',
    details: 'Mass transit means fewer vehicles on roads and cleaner air.'
  },
  {
    imageurl:'/ViewAllTips/waterbottle.jpg',
    title:'Hydrate the Green Way',
    description:'Ditch plastic bottles for a resuable one.',
    details:'Helps keep landfills and oceans free from single-use plastic.',
  },

  {
    imageurl:'/ViewAllTips/airdryclothes.jpg',
    title:'Air-Dry Clothes',
    description: 'Skip the dryer and let the sun do the work.',
    details: 'Saves electricity and preserves fabric quality.',
  },
  {
    imageurl:'/ViewAllTips/freshveg.webp',
    title:'Eat Local',
    description:'Support nearby farms and reduce food transport emissions.',
    details:'Seasonal food is fresher, cheaper, and eco-friendlier.',
  },
  {
    imageurl:'/ViewAllTips/planting.jpg',
    title:'Green Your Space',
    description:'Boost oxygen, reduce CO₂, and beautify your surroundings.',
    details:' Even one tree can offset a car`s emissions for months.'
  }
 
];

}
