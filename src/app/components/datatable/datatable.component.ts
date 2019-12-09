import { Component, OnInit, ViewChild } from '@angular/core';
import { OffersService, IOffer, DEFAULT_OFFER } from '../../services/offers.service';
import { Router, ActivatedRoute } from '@angular/router';
import {DetailOfferComponent} from '../detail-offer/detail-offer.component';
import { Observable, of, from, zip } from 'rxjs';
import { map, pluck } from 'rxjs/operators';
import {MatDialog, MatDialogConfig} from '@angular/material';
import {MatPaginator, MatTableDataSource, MatSort} from '@angular/material';
import { NavService } from '../../services/nav.service';
// interface for offers

@Component({
  selector: 'app-datatable',
  templateUrl: './datatable.component.html',
  styleUrls: ['./datatable.component.css']
})
export class DatatableComponent implements OnInit {
  public offers$: Observable<IOffer[] | null> = of(null);
  //displayedColumns = ['title', 'branch', 'duration', 'prerequisites', 'positions'];
  offerKeyValues: Map<string, IOffer> = new Map();
  dataSource!: MatTableDataSource<IOffer>;
  branch: Observable<string>;


  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  get dataTableLength() {
    return this.offerKeyValues.size;
  }

  get isMobile() {
    return this.navService.isMobile();
  }

  get displayedColumns() {
   let temp = this.navService.isMobile() ? ['title','duration', 'prerequisites'] : ['title', 'branch', 'duration', 'prerequisites', 'positions'];
   return temp
  }

  constructor(private Offers: OffersService, public dialog: MatDialog, route: ActivatedRoute, private navService: NavService) {
    this.branch = route.queryParams.pipe( pluck('branch') );
    this.fetchOfferKeys(this.branch);
  }

  applyFilter(filterValue: string): void {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit(): void {
    // this.dataSource.paginator = this.paginator;
    // this.dataSource.sort = this.sort;
  }

  objectKeys(branch: string) {
    return Object.keys(branch);
  }

  private fetchOfferKeys(branch$: Observable<string>) {
    this.Offers.fetchOffers().subscribe(actions => {
      actions.forEach(action => {
        const value = action.payload.val() || DEFAULT_OFFER;
        const id = action.payload.key;
        value['_id'] = id;
        this.offerKeyValues.set(id || '', value);
      });
      branch$.subscribe(branch => {
          this.dataSource = new MatTableDataSource(
            Array.from(this.offerKeyValues.values()).filter((offer: IOffer) => branch ? offer.branch.hasOwnProperty(branch) : true)
          );
      });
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
    return offer_detail;

  }

}


