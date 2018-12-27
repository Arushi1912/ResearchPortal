import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material';
import { ActivatedRoute } from '@angular/router';
import { AngularFireDatabase } from 'angularfire2/database';
import { zip, Observable, BehaviorSubject, of } from 'rxjs';
import { DragulaService } from 'ng2-dragula';
import { map, flatMap, pluck, filter, tap, startWith, first } from 'rxjs/operators';
import * as _ from 'lodash';

const compareFn = (a: number | string, b: number | string, isAsc: boolean) => (a < b ? -1 : 1) * (isAsc ? 1 : -1);

@Component({
  selector: 'app-offer-status',
  templateUrl: './offer-status.component.html',
  styleUrls: ['./offer-status.component.css']
})
export class OfferStatusComponent implements OnInit {
  public readonly DRAGULA_GROUP_NAME = 'select-students';
  selectionColumns = ['name', 'skills', 'pdf', 'status'];
  rankingColumns = ['name', 'skills', 'pdf', 'rank'];
  uid$: Observable<string>;
  disable$: Observable<boolean>;
  rawApplicants$ = of([] as Applicant[]);
  applicants$ = of([] as Applicant[]);
  selectedApplicants$ = of([] as Applicant[]);
  sort$ = new BehaviorSubject({active: '', direction: ''});
  paginator$ = new BehaviorSubject({pageIndex: 0, pageSize: 5});
  length$ = new BehaviorSubject(0);
  filter$ = new BehaviorSubject('');
  statusUpdates$ = new BehaviorSubject(new Map<string, string>());
  loading$ = new BehaviorSubject(true);
  saving$ = new BehaviorSubject(false);

  constructor(readonly activatedRoute: ActivatedRoute,
    private readonly db: AngularFireDatabase,
    private readonly snackBar: MatSnackBar,
    readonly dragulaService: DragulaService) {

    this.uid$ = activatedRoute.params.pipe(pluck('uid'));

    this.rawApplicants$ = this.uid$.pipe(
      tap(() => this.loading$.next(true)),
      flatMap(offerUID => db.object<Students>(`offers/${offerUID}/status/students`).valueChanges().pipe(
        filter(Boolean),
        flatMap(students => zip(...Object.keys(students || {})
                              .map(studentUID => zip(
                                db.object<number>(`users/${studentUID}/regno`).valueChanges(),
                                db.object<Skills>(`users/${studentUID}/skills`).valueChanges().pipe(
                                  map(x => Object.keys(x || {}))
                                )
                              ).pipe(
                                filter(Boolean),
                                map(([regno, skills]) => ({
                                  name: `${studentUID.slice(0, 3)}${regno.toString().slice(-3)}`,
                                  skills: skills,
                                  pdf:  students[studentUID].pdf,
                                  status: students[studentUID].status,
                                  rank: students[studentUID].rank,
                                  uid: studentUID
                                } as Applicant)),
                                // TODO: Upgrade to TS 3?
                              )))
        )
      )),
      flatMap(data => this.statusUpdates$.pipe(
        map(updates => data.map(x => ({...x, status: ( x.status !== 'rejected' && updates.get(x.uid) ) || x.status})))
      ))
    );

    this.applicants$ = this.rawApplicants$.pipe(
      flatMap(data => this.filter$.pipe(
        map(filter => filter.toLocaleLowerCase()),
        map(filter => data.filter(x => x.name.toLocaleLowerCase().includes(filter) ||
                                      x.skills.some(y => y.toLocaleLowerCase().includes(filter)) ||
                                      x.status.toLocaleLowerCase().includes(filter) ||
                                      x.rank.toString() === filter
                                  ))
      )),
      flatMap(data => this.sort$.pipe(
        map(({active, direction}) => {
          if (!active || !direction) {
            return data;
          }
          return data.sort((a, b) => {
            switch (active) {
              case 'name': return compareFn(a.name, b.name, direction === 'asc');
              case 'skills': return compareFn(a.skills.toString(), b.skills.toString(), direction === 'asc');
              case 'status': return compareFn(a.status, b.status, direction === 'asc');
              default: return 0;
            }
          });
        })
      )),
      tap(data => this.length$.next(data.length)),
      flatMap(data => this.paginator$.pipe(
        map(({pageIndex, pageSize}) => data.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize))
      )),
      tap(() => this.loading$.next(false))
    );

    this.selectedApplicants$ = this.rawApplicants$.pipe(
      map(data => data.filter(x => x.status === 'approved').sort((a, b) => a.rank < b.rank ? -1 : 1).map((x, i) => ({...x, rank: i + 1}))),
      flatMap(data => dragulaService.dropModel(this.DRAGULA_GROUP_NAME).pipe(
        map(({targetModel}) => targetModel.map((x, i) => ({...x, rank: i + 1}))),
        startWith(data),
      )),
      tap(() => this.loading$.next(false))
    );

    this.disable$ = this.uid$.pipe(flatMap(uid => db.object(`offers/${uid}/status/active`).valueChanges()), map(x => !x));
  }

  shouldCheck(status: string): boolean {
    return status === 'approved';
  }

  showPDF(url: string): void {
    window.open(url);
  }

  ngOnInit() {}

  statusUpdate(uid: string, newStatus: boolean): void {
    const updateMap = <K, V>(map: Map<K, V>, uid: K, status: V) => {
      if (map.delete(uid)) {
        return map;
      }
      return map.set(uid, status);
    };
    this.statusUpdates$.next(updateMap(this.statusUpdates$.getValue(), uid, newStatus ? 'approved' : 'pending'));
  }

  saveChanges(): void {
    zip(this.uid$, this.rawApplicants$).pipe(
      tap(() => this.saving$.next(true)),
      first(),
      map(([ouid, rawData]) => _.difference(
                                              ( ( this.dragulaService
                                                .find(this.DRAGULA_GROUP_NAME).drake.models as Applicant[][] ) [0])
                                                .map(x => ({suid: x.uid, rank: x.rank})),
                                              rawData.map(x => ({suid: x.uid, rank: x.rank}))
                                            ).map(({suid, rank}) => ({
                                              [`offers/${ouid}/status/students/${suid}/rank`]: rank
                                            }))
      ),
      flatMap(rankUpdates => zip(this.uid$, this.statusUpdates$).pipe(
        first(),
        map(([ouid, statusUpdates]) => (Array.from(statusUpdates.entries()).map(([suid, status]) => ({
                                                                  [`offers/${ouid}/status/students/${suid}/status`]: status,
                                                                  [`users/${suid}/my_offers/${ouid}/status`]: status
                                                                })) as {[key: string]: string | number}[]).concat(rankUpdates)
        )
      )),
      map(updates => updates.reduce((x, update) => ({...x, ...update}), {}))
    ).subscribe(updates => this.db.object('/').update(updates)
                            .then(() => this.snackBar.open('Sucessfully submitted.', 'Dismiss', {duration: 2000}))
                            .catch(() => this.snackBar.open('An error occured, please try again later.', 'Dismiss', {duration: 2000}))
    ).add(() => this.saving$.next(false));
  }
}

interface Applicant {
  name: string;
  skills: string[];
  pdf: string;
  status: string;
  rank: number;
  uid: string;
}

interface Students {
  [key: string]: {
    pdf: string,
    status: string,
    rank: number
  };
}

interface Skills {
  [key: string]: string;
}
