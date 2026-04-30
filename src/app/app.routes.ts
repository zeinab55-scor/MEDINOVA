import { Routes } from '@angular/router';
import { Home } from '../Component/home/home';
import { About } from '../Component/about/about';
import { Service } from '../Component/service/service';
import { Pricing } from '../Component/pricing/pricing';
import { Bloggrid } from '../Component/bloggrid/bloggrid';
import { Blogdetail } from '../Component/blogdetail/blogdetail';
import { Team } from '../Component/team/team';
import { Testimonial } from '../Component/testimonial/testimonial';
import { Appointment } from '../Component/appointment/appointment';
import { Search } from '../Component/search/search';
import { Contact } from '../Component/contact/contact';
import { Details } from '../Component/details/details';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:"full"},
    {path:'home',component:Home},
    {path:'about',component:About},
    {path:'service',component:Service},
    {path:'pricing',component:Pricing},
    {path:'bloggrid',component:Bloggrid},
    {path:'blogdetail',component:Blogdetail},
    {path:'team',component:Team},
    {path:'testimonail',component:Testimonial},
    {path:'appointment',component:Appointment},
    {path:'search',component:Search},
    {path:'contact',component:Contact},
    {path:'details/:id',component:Details},
    {path:'***',redirectTo:'home'}
];
