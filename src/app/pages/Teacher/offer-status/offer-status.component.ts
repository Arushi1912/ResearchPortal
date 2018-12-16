import { Component, OnInit, ViewChild, EventEmitter } from '@angular/core'
import { MatPaginator, MatTableDataSource, MatSort, MatCheckboxChange, MatSnackBar } from '@angular/material';;
import { ActivatedRoute } from '@angular/router';
import { AngularFireDatabase } from 'angularfire2/database';
import { combineLatest, zip, from, Observable, of } from 'rxjs'
import { DragulaService } from 'ng2-dragula';
import { map, switchMap, flatMap, take, toArray } from 'rxjs/operators';

@Component({
  selector: 'app-offer-status',
  templateUrl: './offer-status.component.html',
  styleUrls: ['./offer-status.component.css']
})
export class OfferStatusComponent implements OnInit {
  public readonly DRAGULA_GROUP_NAME = 'select-students';
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  dataSource: MatTableDataSource<{name: string, skills: string[], pdf: string, status: string}>;
  displayedColumns = ['name', 'skills', 'pdf', 'status'];
  displayedColumns_ = ['name', 'skills', 'pdf', 'status','preference'];
  update: Map<string, string> = new Map();
  disable$: Observable<boolean>;
  intake$: Observable<number | null>;
  selected$: Observable<number>;
  checkedStudents: Map<string, object> = new Map();
  dataSource_: MatTableDataSource<{name: string, skills: string[], pdf: string, status: string, preference: number}>;


  get disableSave() {
    return this.update.size == 0;
  }

  constructor(private readonly activatedRoute: ActivatedRoute, private readonly db: AngularFireDatabase, private readonly snackBar: MatSnackBar, private dragula: DragulaService) {
    const uid$ = this.activatedRoute.params.pipe(map(params => params['uid']));
    const offerDetails$ = uid$.pipe(switchMap(uid => db.object(`offers/${uid}/status/students`).valueChanges()));
    const studentUIDs$ = offerDetails$.pipe(flatMap(offerDetails => from(Object.keys(offerDetails || {}))));
    const n$ = offerDetails$.pipe(map(offerDetails => Object.keys(offerDetails || {}).length));
    const studentRegno$ = studentUIDs$.pipe(flatMap(uid => db.object(`users/${uid}/regno`).valueChanges() ));
    const status$ = offerDetails$.pipe(flatMap(offerDetails => from(Object.values(offerDetails || {}).map(x => x['status']))));
    const urls$ = offerDetails$.pipe(flatMap(offerDetails => from(Object.values(offerDetails || {}).map(x => x['pdf']))))
    const skills$ = studentUIDs$.pipe(flatMap(uid => db.object(`users/${uid}/skills`).valueChanges().pipe(map(x => Object.keys(x || {}))) ));
    const data$ = n$.pipe(flatMap(n => 
      zip(studentUIDs$, studentRegno$, skills$, urls$, status$).pipe(map(([uid, regno, skills, url, status]) => {  return  {
        name: `${uid.slice(0, 3)}${regno!.toString().slice(-3)}`,
        skills: skills,
        pdf: url,
        status: status,
        uid: uid
      };
    }), take(n), toArray())));

    this.intake$ = uid$.pipe(flatMap(uid => db.object<number>(`offers/${uid}/positions`).valueChanges()));
    this.selected$ = data$.pipe(map(data => data.filter(x => x.status === 'pending').length));

    this.dataSource = new MatTableDataSource();
    this.dataSource_ = new MatTableDataSource();
    data$.subscribe(data => {
      this.checkedStudents = this.initializeChecked(data);
      this.dataSource.data = data;
      this.paginator.length = data.length;
    });
    this.disable$ = uid$.pipe(flatMap(uid => db.object(`offers/${uid}/status/active`).valueChanges()), map(x => !x));
    this.dragulaSelect();

  }

  initializeChecked(data) {
    let temp = new Map();
    data.forEach(d => temp.set(d['uid'],d));
    return temp;
  }

  applyFilter(filterValue: string): void {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  shouldCheck(status: string): boolean {
    return status === 'approved';
  }

  showPDF(url: string): void {
    window.open(url);
  }

  dragulaSelect() {
    this.dragula.dropModel(this.DRAGULA_GROUP_NAME).subscribe(ret => {
      let targetModel = ret.targetModel;
      console.table(targetModel);
      targetModel.map((element,index) => {
        console.log(element);
        element['preference']=index+1;
      });
    let isEqual = _.isEqual(new Set(targetModel),new Set(this.list));
    this.disableSave = isEqual;
    });
  }

  selection(source: MatCheckboxChange, uid: string, oldStatus: string, row: object): void {
    const selected$ = this.selected$.pipe(map(x => x + (source.checked ? +1 : -1)));
    zip(selected$, this.intake$).subscribe(([selected, intake]) => {
      if (selected > (intake || 0)) {
        source.checked = false;
        this.snackBar.open(`You may only select ${intake} student${intake == 1 ? '' : 's'}.`, 'Dismiss', {duration: 3000});
      } else {
      const newStatus = source.checked ? 'approved' : 'pending';
        if (!source.checked) {
          this.update.delete(uid);
          this.checkedStudents.delete(uid);
          console.log('this.checkedStudents.delete',this.checkedStudents)
        } else {
          let row_ = row;
          row_.preference = '-';
          console.log(row_,'row_')
          this.checkedStudents.set(uid,row_);
          console.log('this.checkedStudents',this.checkedStudents);
          this.update.set(uid, newStatus);
        }
        this.selected$ = of(selected);
        console.log(this.update);
      })
  }

   selection_(source: MatCheckboxChange, uid: string, oldStatus: string, row: object): void {
    const selected$ = this.selected$.pipe(map(x => x + (source.checked ? +1 : -1)));
    zip(selected$, this.intake$).subscribe(([selected, intake]) => {
        if (!source.checked) {
          this.update.delete(uid);
          this.checkedStudents.delete(uid);
          console.log('this.checkedStudents.delete',this.checkedStudents)
        } else {
          let row_ = row;
          row_.preference = '-';
          this.checkedStudents.set(uid,row_);
          console.log('this.checkedStudents',this.checkedStudents);
          //this.update.set(uid, newStatus);
        }
        this.selected$ = of(selected);
      })
  }

  ngOnInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  saveChanges(): void {
    const uid$ = this.activatedRoute.params.pipe(map(params => params['uid']));
    const dbUpdate$ = uid$.pipe(map(ouid => {
      const obj:{[key: string]: any} = {};
      this.update.forEach((status, suid) => {
        obj[`offers/${ouid}/status/students/${suid}/status`] = status;
      });
      return obj;
    }));
   
    dbUpdate$.subscribe(dbUpdate => this.db.object('/').update(dbUpdate).then(_ => this.update.clear()));
  }

  preferences() {
    console.log(this.checkedStudents.size)
    let check = this.checkedStudents.size != 0? true : false;
    console.log('check',check);
    this.dataSource_.data = check? this.checkedStudents.values() : this.dataSource.data;
    console.log(this.dataSource.data, this.dataSource_.data);
    this.dataSource_ = new MatTableDataSource(Array.from(this.checkedStudents.values()));
    this.dragulaSelect();
    console.log('this.dataSource_.data',this.dataSource_.data);
  }

}
