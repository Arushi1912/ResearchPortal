import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AngularFireDatabase } from '@angular/fire/database';
import { AppliedOffersService, AO } from '../../../services/applied-offers.service';
import { NavService } from '../../../services/nav.service';
import { DragulaService } from 'ng2-dragula';
import { MatPaginator, MatTableDataSource, MatSort } from '@angular/material';
import { map, flatMap, pluck, filter, tap, startWith, first } from 'rxjs/operators';
import { AuthService } from '../../../services/auth.service';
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

  constructor(private authService: AuthService, private dragula: DragulaService, private appliedOffersService: AppliedOffersService, 
              route: ActivatedRoute, private db: AngularFireDatabase) {
    window.addEventListener('touchmove', function() {});
    this.dragula.dropModel(this.DRAGULA_GROUP_NAME).subscribe(ret => {
      const targetModel = ret.targetModel;
      targetModel.map((element, index) => {
        element['preference']['rank'] = index + 1;
      });
      const isEqual = _.isEqual(new Set(targetModel), new Set(this.list));
      this.update = targetModel
      this.disableSave = isEqual;
    });

    this.dataSource = new MatTableDataSource();
    this.appliedOffersService.fetchOffers().subscribe(data => {
      data = data.sort((a, b) => (a['preference']['rank'] < b['preference']['rank']) ? -1 : 1);
      this.dataSource.data = data;
      this.paginator.length = data.length;
      this.list = JSON.parse(JSON.stringify(data));
    });
  }


  applyFilter(filterValue: string): void {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

   saveChanges(): void {
    const obj2 = {};
    this.update.forEach(x => {
      let id = x['_id'];
      let obj = {
        [`${id}`] : x['preference']
      }
      Object.assign(obj2, obj);
    })
    this.authService.uid.subscribe(sUID => this.updateDB(sUID, obj2));
  }

  updateDB(sUID: any, obj: any) {
    const updates = {
        [`users/${sUID}/my_offers`]: obj
        };
      this.db.object(`/`).update(updates);
  }


   ngOnInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
}
