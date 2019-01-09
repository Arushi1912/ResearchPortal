import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AppliedOffersService, AO, DEFAULT_AO} from '../../../services/applied-offers.service';
import { Observable, of, from, zip } from 'rxjs';
import { map } from 'rxjs/operators';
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
  displayedColumns = ['title', 'status', 'name', 'preference'];
  list: AO[] = [];
  update: AO[] = [];
  disableSave = false;

  constructor(private dragula: DragulaService, private AO: AppliedOffersService, route: ActivatedRoute) {
    window.addEventListener('touchmove', function() {})
  	this.dragula.dropModel(this.DRAGULA_GROUP_NAME).subscribe(ret => {
  	  const targetModel = ret.targetModel;
  	  targetModel.map((element, index) => {
  	  	element['preference']['rank'] = index + 1;
  	  });
  	  const isEqual = _.isEqual(new Set(targetModel), new Set(this.list));
  	  this.disableSave = isEqual;
    });

    this.dataSource = new MatTableDataSource();
    this.AO.fetchOffers().subscribe(data => {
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

