import { Component, OnInit } from '@angular/core';
import { OffersService, IOffer } from '../../services/offers.service';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
//interface for offers

@Component({
  selector: 'app-datatable',
  templateUrl: './datatable.component.html',
  styleUrls: ['./datatable.component.css']
})
export class DatatableComponent implements OnInit {
	public offers$: Observable<IOffer[] | null> = of(null);
	displayedColumns = ['title', 'desc','duration'];

  constructor(private Offers: OffersService) { }

  public ngOnInit() {
 		this.offers$ = this.Offers.fetchOffers().pipe(map(offers => offers.map(offer => 
 			this.getOffers(offer)
 			//return {title: offer.title, active: offer.active, desc: offer.desc.toUpperCase()}
 			)
 		));
  }

  getOffers(offer: IOffer) {
 		return offer
  }
  detail(){
  	console.log('i got clicked!');
  }

}
