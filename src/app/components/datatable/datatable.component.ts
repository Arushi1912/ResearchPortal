import { Component, OnInit, ViewChild } from '@angular/core';
import { OffersService, IOffer, DEFAULT_OFFER } from '../../services/offers.service';
import { TeacherprofileService } from '../../services/teacherprofile.service';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute } from '@angular/router';
import { DetailOfferComponent } from '../detail-offer/detail-offer.component';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { map, first, flatMap} from 'rxjs/operators';
import { MatDialog, MatDialogConfig } from '@angular/material';
import { AngularFireDatabase } from '@angular/fire/database';
import { MatPaginator, MatTableDataSource, MatSort } from '@angular/material';
// interface for offers

const STUDENT_COLUMNS = ['title', 'branch', 'duration', 'prerequisites', 'positions'];
const TEACHER_COLUMNS = ['title', 'branch', 'duration', 'prerequisites', 'positions', 'pdf', 'status'];

@Component({
  selector: 'app-datatable',
  templateUrl: './datatable.component.html',
  styleUrls: ['./datatable.component.css']
})
export class DatatableComponent implements OnInit {
  public offers$: Observable<IOffer[] | null> = of(null);
  offerKeyValues: Map<string, IOffer> = new Map();
  dataSource!: MatTableDataSource<IOffer>;
  branch: Observable<string>;
  teacherhead: Observable<boolean>;
  displayedColumns: Observable<string[]>;
  statusUpdates$ = new BehaviorSubject(new Map<string, boolean>());

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  get dataTableLength() {
    return this.offerKeyValues.size;
  }

  constructor(public db: AngularFireDatabase, private Offers: OffersService, private auth: AuthService, public dialog: MatDialog, route: ActivatedRoute, teacherProfile: TeacherprofileService) {
    this.teacherhead = this.auth.teacherhead;
    this.branch = route.queryParams.pipe( map(params => params['branch']) );
    const department$ = this.auth.teacherhead.pipe(flatMap(teacherhead => teacherhead ? teacherProfile.fetchBranch() : []));
    this.auth.teacherhead.subscribe(teacherhead => teacherhead ? this.fetchOfferKeys(this.branch, department$) : this.fetchOfferKeys(this.branch));
    this.displayedColumns = this.auth.teacherhead.pipe(map(teacherhead => teacherhead ? TEACHER_COLUMNS : STUDENT_COLUMNS));
  }

  applyFilter(filterValue: string): void {
    console.table(this.dataSource.data);
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  ngOnInit(): void {
  }

  objectKeys(branch: string) {
    return Object.keys(branch);
  }

  showPDF(url: string): void {
    window.open(url);
  }

  statusUpdate(uid: string, newStatus: boolean): void {
    const updateMap = <K, V>(oldMap: Map<K, V>, key: K, value: V) => {
      if (oldMap.delete(key)) {
        return oldMap;
      }
      return oldMap.set(key, value);
    };
    this.statusUpdates$.next(updateMap(this.statusUpdates$.getValue(), uid, newStatus));
  }

  approveOffers() {
    const confirm = window.confirm('Are you sure you want to approve these offers?');
    if (confirm) {
      this.updateDB();
    }
  }

  updateDB() {
    this.statusUpdates$.pipe(first(), map(status => Array.from(status.entries()).map(([ouid, verify]) => ({
                                              [`offers/${ouid}/verified`]: verify
                                            })).reduce((acc, curr) => ({...acc, ...curr}), {}))).subscribe(x => this.db.object('/').update(x));
  }

  private fetchOfferKeys(branch: Observable<string>, department?: Observable<string>) {
    this.Offers.fetchOffers(department).subscribe(actions => {
      this.offerKeyValues.clear();
      actions.forEach(action => {
        const value = action.payload.val() || DEFAULT_OFFER;
        const id = action.payload.key;
        value['_id'] = id;
        this.offerKeyValues.set(id || '', value);
      });

      branch.subscribe(branch => {
          this.dataSource = new MatTableDataSource(Array.from(this.offerKeyValues.values()).filter((offer: IOffer) => branch ? offer.branch.hasOwnProperty(branch) : true));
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


