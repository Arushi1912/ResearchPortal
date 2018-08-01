import { Component, OnInit } from '@angular/core';
import { OffersService, IOffer } from '../../services/offers.service';
import {DetailOfferComponent} from '../detail-offer/detail-offer.component';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import {MatDialog, MatDialogConfig} from '@angular/material';

//interface for offers

@Component({
  selector: 'app-datatable',
  templateUrl: './datatable.component.html',
  styleUrls: ['./datatable.component.css']
})
export class DatatableComponent implements OnInit {
	public offers$: Observable<IOffer[] | null> = of(null);
	displayedColumns = ['title','duration', 'prerequisites'];
  offerKeyValues: Map<string, IOffer> = new Map();
  detailOffer: {}

  get datatableSource() {
    return Array.from(this.offerKeyValues.entries());
  }

  constructor(private Offers: OffersService, public dialog: MatDialog) { 
    this.fetchOfferKeys();
  }

  public ngOnInit() {
}
  private fetchOfferKeys() {
    this.Offers.fetchOffers().subscribe(actions => {
      actions.forEach(action => {
        const value = action.payload.val();
        const id = action.payload.key;
        this.offerKeyValues.set(id, value);
      });
    });
  }
  openDialog(offer: IOffer): void {
    const dialogConfig = new MatDialogConfig();
     dialogConfig.closeOnNavigation = true;
     dialogConfig.autoFocus = true;
     dialogConfig.hasBackdrop = true;
     this.detailOffer=this.getOfferDetail(offer);
     dialogConfig.data = {
      detailOffer: this.detailOffer
    };
    console.log(this.detailOffer);
    let dialogRef = this.dialog.open(DetailOfferComponent, dialogConfig);
  }

  getOffers(offer: IOffer) {
 		return offer;
  }
  getOfferDetail(offer: IOffer) {
    var offer_detail = this.offerKeyValues.get(offer);
    return offer_detail

  }
  detail(){
  	console.log('i got clicked!');
  }

}
