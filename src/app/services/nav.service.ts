import {EventEmitter, Injectable} from '@angular/core';
import {Event, NavigationEnd, Router} from '@angular/router';
import {BehaviorSubject} from 'rxjs';

@Injectable()
export class NavService {
  public appDrawer: any;
  status: boolean = true;
  public currentUrl = new BehaviorSubject<string>('undefined');
  screenWidth: number;

  constructor(private router: Router) {
  	this.screenWidth = window.innerWidth;
    window.onresize = () => {
    	this.screenWidth = window.innerWidth;
  	};
    this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationEnd) {
        this.currentUrl.next(event.urlAfterRedirects);
      }
    });
  }

  public closeNav() {
  	console.log(this.appDrawer);
    // this.appDrawer.close();
  }

  public openNav() {
    this.appDrawer.open();
  }

	public statusNav() {
		return this.status;
	}

  public open() {
     this.status = true;
  }


  public close() {
     this.status = false;
  }

  public toggle(): void {
  this.status = !this.status;
 }

 	public isMobile() {
 		return this.screenWidth<840;
 	}
}
