import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppliedOffersService, AO } from '../../../services/applied-offers.service';
import { NavService } from '../../../services/nav.service';
import { DragulaService } from 'ng2-dragula';
import { MatPaginator, MatTableDataSource, MatSort } from '@angular/material';
import * as _ from 'lodash';

@Component({
  selector: 'app-applied-offers',
  templateUrl: './applied-offers.component.html',
  styleUrls: ['./applied-offers.component.css']
})

export class AppliedOffersComponent implements OnInit {
  public readonly DRAGULA_GROUP_NAME = 'applied-offers';
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  dataSource: MatTableDataSource<AO>;
  list: AO[] = [];
  update: AO[] = [];
  disableSave = false;

  get displayedColumns() {
   let temp = this.navService.isMobile() ? ['title', 'status', 'preference'] : ['title', 'status', 'name', 'preference'];
   return temp
  }

  constructor(private dragula: DragulaService, private appliedOffersService: AppliedOffersService, 
              private navService: NavService, route: ActivatedRoute) {
    window.addEventListener('touchmove', function() {});
    this.dragula.dropModel(this.DRAGULA_GROUP_NAME).subscribe(ret => {
      const targetModel = ret.targetModel;
      targetModel.map((element, index) => {
        element['preference']['rank'] = index + 1;
      });
      const isEqual = _.isEqual(new Set(targetModel), new Set(this.list));
      this.disableSave = isEqual;
    });

    this.dataSource = new MatTableDataSource();
    this.appliedOffersService.fetchOffers().subscribe(data => {
      data = data.sort((a, b) => (a.preference < b.preference) ? -1 : 1);
      this.dataSource.data = data;
      this.paginator.length = data.length;
      this.list = JSON.parse(JSON.stringify(data));
    });
  }


  applyFilter(filterValue: string): void {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

   saveChanges(): void {
    // const uid$ = this.activatedRoute.queryParams.pipe(map(params => params['uid']));
    // const dbUpdate$ = uid$.pipe(map(ouid => {
    //   const obj:{[key: string]: any} = {};
    //   this.update.forEach((status, suid) => {
    //     obj[`offers/${ouid}/status/students/${suid}/status`] = status;
    //     obj[`students/${suid}/my_offers/${ouid}`] = status;
    //   });
    //   return obj;
    // }));

    // dbUpdate$.subscribe(dbUpdate => this.db.object('/').update(dbUpdate).then(_ => this.update.clear()));
  }

   ngOnInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
}
