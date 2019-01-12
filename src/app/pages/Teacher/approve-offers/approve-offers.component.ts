import { Component, OnInit, ViewChild } from '@angular/core';
import { OffersService, IOffer, DEFAULT_OFFER } from '../../../services/offers.service';
import { Router, ActivatedRoute } from '@angular/router';
import {DetailOfferComponent} from '../../../components/detail-offer/detail-offer.component';
import { Observable, of, from, zip } from 'rxjs';
import { map } from 'rxjs/operators';
import {MatDialog, MatDialogConfig} from '@angular/material';
import {MatPaginator, MatTableDataSource, MatSort} from '@angular/material';

@Component({
  selector: 'app-approve-offers',
  templateUrl: './approve-offers.component.html',
  styleUrls: ['./approve-offers.component.css']
})
export class ApproveOffersComponent implements OnInit {

  constructor(private Offers: OffersService, public dialog: MatDialog, route: ActivatedRoute) {

  }

  ngOnInit(): void {
  }

}
