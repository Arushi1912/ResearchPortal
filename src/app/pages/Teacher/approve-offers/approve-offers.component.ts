import { Component, OnInit, ViewChild } from '@angular/core';
import { OffersService, IOffer, DEFAULT_OFFER } from '../../../services/offers.service';
import { Router, ActivatedRoute } from '@angular/router';
import {DetailOfferComponent} from '../../../components/detail-offer/detail-offer.component';
import { Observable, of, from, zip } from 'rxjs';
import { map } from 'rxjs/operators';
import {MatDialog, MatDialogConfig} from '@angular/material';
import {MatPaginator, MatTableDataSource, MatSort} from '@angular/material';
// interface for offers

@Component({
  selector: 'app-approve-offers',
  templateUrl: './approve-offers.component.html',
  styleUrls: ['./approve-offers.component.css']
})
export class ApproveOffersComponent implements OnInit {
  // public offers$: Observable<IOffer[] | null> = of(null);
  // displayedColumns = ['title', 'branch', 'duration', 'prerequisites', 'positions'];
  // offerKeyValues: Map<string, IOffer> = new Map();
  // dataSource!: MatTableDataSource<IOffer>;
  // branch: Observable<string>;


  // @ViewChild(MatPaginator) paginator!: MatPaginator;
  // @ViewChild(MatSort) sort!: MatSort;

  // get dataTableLength() {
  //   return this.offerKeyValues.size;
  // }

  constructor(private Offers: OffersService, public dialog: MatDialog, route: ActivatedRoute) {
    // this.branch = route.queryParams.pipe( map(params => params['branch']) );
    // this.fetchOfferKeys(this.branch);
   // let offers = this.Offers.fetchNVOffers('eee')
    //console.log(offers);
  }

  // applyFilter(filterValue: string): void {
  //   this.dataSource.filter = filterValue.trim().toLowerCase();
  // }

  ngOnInit(): void {
  //   // this.dataSource.paginator = this.paginator;
  //   // this.dataSource.sort = this.sort;
  }

  // objectKeys(branch: string) {
  //   return Object.keys(branch);
  // }

  // private fetchOfferKeys(branch: Observable<string>) {
  //   this.Offers.fetchVerifiedOffers().subscribe(actions => {
  //     actions.forEach(action => {
  //       const value = action.payload.val() || DEFAULT_OFFER;
  //       const id = action.payload.key;
  //       value['_id'] = id;
  //       this.offerKeyValues.set(id || '', value);
  //     });
  //     branch.subscribe(branch => {
  //         this.dataSource = new MatTableDataSource(Array.from(this.offerKeyValues.values()).filter((offer: IOffer) => branch ? offer.branch.hasOwnProperty(branch) : true));
  //         console.log(this.dataSource)
  //     });
  //     this.dataSource.paginator = this.paginator;
  //     this.dataSource.sort = this.sort;
  //   });
  // }

  // openDialog(offer: string): void {
  //   const dialogConfig = new MatDialogConfig();
  //    dialogConfig.closeOnNavigation = true;
  //    dialogConfig.autoFocus = true;
  //    dialogConfig.hasBackdrop = true;
  //    dialogConfig.data = {
  //     detailOffer: this.getOfferDetail(offer)
  //   };
  //   const dialogRef = this.dialog.open(DetailOfferComponent, dialogConfig);
  // }

  // getOffers(offer: IOffer) {
  //   return offer;
  // }

  // getOfferDetail(offer: string): IOffer {
  //   const offer_detail = this.offerKeyValues.get(offer) || DEFAULT_OFFER;
  //   return offer_detail;

  // }

}


