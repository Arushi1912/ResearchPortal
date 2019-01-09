import { Component, OnInit, Output, EventEmitter, Inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {MatDialog, MatDialogRef, MAT_DIALOG_DATA} from '@angular/material';
import {IOffer} from '../../services/offers.service';
import {Observable, of} from 'rxjs';

@Component({
  selector: 'app-detail-offer',
  templateUrl: './detail-offer.component.html',
  styleUrls: ['./detail-offer.component.css']
})
export class DetailOfferComponent {
   @Output() modalClose: EventEmitter<any> = new EventEmitter<any>();

  constructor( private router: Router, route: ActivatedRoute,
    public dialogRef: MatDialogRef<DetailOfferComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any) {

  }
  goEnroll() {
     this.router.navigate(['student/enroll'], { queryParams: {offer: this.data.detailOffer._id, offerName: this.data.detailOffer.title} });
  }

  closeModal( $event: any) {
    this.router.navigate([{outlets: {modal: null}}]);
    this.modalClose.next($event);
  }
}
