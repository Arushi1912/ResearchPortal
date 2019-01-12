import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppliedOffersService, AO } from '../../../services/applied-offers.service';
import { AuthService } from '../../../services/auth.service';
import { DragulaService } from 'ng2-dragula';
import { MatPaginator, MatTableDataSource, MatSort } from '@angular/material';
import { AngularFireDatabase } from '@angular/fire/database';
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

  constructor(private dragula: DragulaService, private db: AngularFireDatabase, private auth: AuthService, private appliedOffersService: AppliedOffersService, route: ActivatedRoute) {
    window.addEventListener('touchmove', function() {});
    this.dragula.dropModel(this.DRAGULA_GROUP_NAME).subscribe(ret => {
      const targetModel = ret.targetModel;
      targetModel.map((element, index) => {
        element.preference['rank'] = index + 1;
      });
      const isEqual = _.isEqual(new Set(targetModel), new Set(this.list));
      this.disableSave = isEqual;
    });

    this.dataSource = new MatTableDataSource();
    this.appliedOffersService.fetchOffers().subscribe(data => {
      data = data.sort((a, b) => (a.preference['rank'] < b.preference['rank']) ? -1 : 1);
      this.dataSource.data = data;
      this.paginator.length = data.length;
      this.list = JSON.parse(JSON.stringify(data));
    });
  }


  applyFilter(filterValue: string): void {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  saveChanges(): void {
    const obj:{[key: string]: any} = {};
    this.auth.uid.subscribe(suid => {
      this.dataSource.data.forEach((element: AO)=> {
          obj[`users/${suid}/my_offers/${element._id}/rank`] = element.preference['rank'];
      } );    
    })
    this.db.object(`/`).update(obj);
    
  }

   ngOnInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
}
