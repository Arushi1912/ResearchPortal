import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AppliedOffersService, AO, DEFAULT_AO} from '../../../services/applied-offers.service';
import { Observable, of, from, zip } from 'rxjs';
import { map } from 'rxjs/operators';
import {MatPaginator, MatTableDataSource, MatSort} from '@angular/material';
// interface for offers

@Component({
  selector: 'app-applied-offers',
  templateUrl: './applied-offers.component.html',
  styleUrls: ['./applied-offers.component.css']
})

export class AppliedOffersComponent implements OnInit {

	@ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  dataSource: MatTableDataSource<AO>;
  displayedColumns = ['title', 'status','name'];

  constructor(private AO: AppliedOffersService, route: ActivatedRoute) {
    this.dataSource = new MatTableDataSource();
    this.AO.fetchOffers().subscribe(data => {
    	console.log('heeey',data);
      this.dataSource.data = data;
      this.paginator.length = data.length;
    });
  }
  
    applyFilter(filterValue: string): void {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

   ngOnInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }



}

