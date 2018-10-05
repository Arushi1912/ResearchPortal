import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, MatTableDataSource, MatSort } from '@angular/material';
import { Router } from '@angular/router';
import { DataSource } from '@angular/cdk/table';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TeacherDashboardDataService, TeacherDashboardOfferData } from 'src/app/services/teacher-dashboard-data.service';

@Component({
  selector: 'app-teacher-dashboard',
  templateUrl: './teacher-dashboard.component.html',
  styleUrls: ['./teacher-dashboard.component.css']
})
export class TeacherDashboardComponent implements OnInit {

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  dataSource: MatTableDataSource<TeacherDashboardOfferData>;
  displayedColumns = ['title', 'fields', 'responses', 'deadline'];

  constructor(dataService: TeacherDashboardDataService, private readonly router: Router) {
    this.dataSource = new MatTableDataSource();
    dataService.dashboardData.subscribe(data => {
      this.dataSource.data = data;
      this.paginator.length = data.length;
    });
  }

  ngOnInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  displayResponse(applicants: Number, positions: Number): string {
    return `${applicants}/${positions}`;
  }

  applyFilter(filterValue: string): void {
    console.log(this.dataSource);
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  showDetails(uid: string): void {
    this.router.navigate(['teacher/offers'], {queryParams: {uid: uid}});
  }

}
