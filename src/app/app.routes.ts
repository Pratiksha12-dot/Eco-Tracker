import { Routes } from '@angular/router';
import { Home } from './home/home';

import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us';
import { ShoppingTips } from './shopping-tips/shopping-tips';
import { TravelTips } from './travel-tips/travel-tips';
import { ViewAllTips } from './view-all-tips/view-all-tips';
import { HomeTips } from './home-tips/home-tips';
import { Blog } from './blog/blog';
import { TermsCondition } from './terms-condition/terms-condition';
import { PrivacyPolicy } from './privacy-policy/privacy-policy';
import { Support } from './support/support';
import { FAQs } from './faqs/faqs';
import { Details } from './details/details';
import { CalculatorForm } from './calculator-form/calculator-form';
import { PersonalInfo } from './personal-info/personal-info';

export const routes: Routes = [
    {path:'', redirectTo:'home', pathMatch:'full'},
    {path:'home', component:Home},
   {path:'personal-info',component:PersonalInfo},
    {path:'home-tips', component:HomeTips},
    {path:'shopping-tips', component:ShoppingTips},
    {path:'travel-tips', component:TravelTips},
    {path:'view-all-tips', component:ViewAllTips},
    {path:'about-us', component:AboutUs},
    {path:'contact-us', component:ContactUs},
    {path:'blog', component:Blog},
    {path:'terms-condition', component:TermsCondition},
    {path:'privacy-policy', component:PrivacyPolicy},
    {path:'support', component:Support},
    {path:'faqs', component:FAQs},
    {path:'blog/:id',component:Details},
    {path:'calculatorforms',component:CalculatorForm}

    
];
