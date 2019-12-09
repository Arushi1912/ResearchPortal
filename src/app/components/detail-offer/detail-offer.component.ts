import { Component, OnInit, Output, EventEmitter, Inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import {MatDialog, MatDialogRef, MAT_DIALOG_DATA} from '@angular/material';
import {IOffer} from '../../services/offers.service';
import { AuthService } from '../../services/auth.service';
import {Observable, of} from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-detail-offer',
  templateUrl: './detail-offer.component.html',
  styleUrls: ['./detail-offer.component.css']
})
export class DetailOfferComponent {
   @Output() modalClose: EventEmitter<any> = new EventEmitter<any>();

  constructor(private auth: AuthService, private router: Router, route: ActivatedRoute,
    public dialogRef: MatDialogRef<DetailOfferComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any) {

  }

  goRoute() {
    this.auth.teacherhead.subscribe(x => x ? window.open(this.data.detailOffer.pdf) :  this.router.navigate(['student/enroll'], { queryParams: {offer: this.data.detailOffer._id, offerName: this.data.detailOffer.title} }));
  }

  closeModal( $event: any) {
    this.router.navigate([{outlets: {modal: null}}]);
    this.modalClose.next($event);
  }
}
