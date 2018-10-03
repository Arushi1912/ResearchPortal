import { Component, OnInit, ViewChild } from '@angular/core';
import { OffersService, IOffer, DEFAULT_OFFER } from '../../services/offers.service';

import {DetailOfferComponent} from '../detail-offer/detail-offer.component';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import {MatDialog, MatDialogConfig} from '@angular/material';
import {MatPaginator, MatTableDataSource, MatSort} from '@angular/material';
// interface for offers

@Component({
  selector: 'app-datatable',
  templateUrl: './datatable.component.html',
  styleUrls: ['./datatable.component.css']
})
export class DatatableComponent implements OnInit {
  public offers$: Observable<IOffer[] | null> = of(null);
  displayedColumns = ['title', 'duration', 'prerequisites', 'positions'];
  offerKeyValues: Map<string, IOffer> = new Map();
  dataSource!: MatTableDataSource<[string, IOffer]>;


  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  get dataTableLength() {
    return this.offerKeyValues.size;
  }

  constructor(private Offers: OffersService, public dialog: MatDialog) {
    this.fetchOfferKeys();
  }

  applyFilter(filterValue: string): void {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit(): void {

  }

  private fetchOfferKeys() {
    this.Offers.fetchOffers().subscribe(actions => {
      actions.forEach(action => {
        const value = action.payload.val();
        const id = action.payload.key;
        this.offerKeyValues.set(id || '', value || DEFAULT_OFFER);
      });
      this.dataSource = new MatTableDataSource(Array.from(this.offerKeyValues.entries()));
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }
  openDialog(offer: string): void {
    const dialogConfig = new MatDialogConfig();
     dialogConfig.closeOnNavigation = true;
     dialogConfig.autoFocus = true;
     dialogConfig.hasBackdrop = true;
     dialogConfig.data = {
      detailOffer: this.getOfferDetail(offer)
    };
    const dialogRef = this.dialog.open(DetailOfferComponent, dialogConfig);
  }

  getOffers(offer: IOffer) {
    return offer;
  }
  getOfferDetail(offer: string): IOffer {
    const offer_detail = this.offerKeyValues.get(offer) || DEFAULT_OFFER;
    offer_detail.uid = offer;
    return offer_detail;

  }

}


