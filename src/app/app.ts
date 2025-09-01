import { Component, signal } from '@angular/core';
import { NavigationEnd, Route, Router, RouterModule, RouterOutlet } from '@angular/router';
import { Nav } from "./nav/nav";
import { Footer } from "./footer/footer";
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nav, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('EcoTracker');
  constructor(private router: Router,private viewPortScroller:ViewportScroller){
    this.router.events.subscribe(event =>{
    if(event instanceof NavigationEnd)
    {
      this.viewPortScroller.scrollToPosition([0,0])
    }
  });
}
}

