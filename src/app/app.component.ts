import { Component, OnInit, HostListener } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { NavService } from './services/nav.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
    routeLinks: any[];
    activeLinkIndex = -1;
    loggedIn: Observable<boolean>;

constructor(private auth: AuthService, private router: Router, private navService: NavService) {
    this.loggedIn = auth.loggedIn;
        this.routeLinks = [
            {
                label: 'Home',
                link: './home',
                index: 0
            }, {
                label: 'About',
                link: './about',
                index: 1
            }, {
                label: 'Contact Us',
                link: './contact',
                index: 2
            }
        ];
    }

ngOnInit(): void {
    this.router.events.subscribe((res) => {
            this.activeLinkIndex = this.routeLinks.indexOf(this.routeLinks.find(tab => tab.link === '.' + this.router.url));
        });
    }

toggle(){
    this.navService.toggle();
    }

get isMobile() {
    return this.navService.isMobile();
    }

}
