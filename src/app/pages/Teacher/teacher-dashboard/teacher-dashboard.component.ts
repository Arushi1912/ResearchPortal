import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, MatTableDataSource } from '@angular/material';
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
  dataSource!: MatTableDataSource<TeacherDashboardOfferData>;
  displayedColumns = ['title', 'fields', 'responses', 'deadline'];
  objectKeys = Object.keys;

  constructor(dataService: TeacherDashboardDataService) {
    this.dataSource = new MatTableDataSource();
    dataService.dashboardData.subscribe(data => {
      this.dataSource.data = data;
      this.paginator.length = data.length;
    });
  }

  ngOnInit() {
    this.dataSource.paginator = this.paginator;
  }

  displayResponse(applicants: Number, positions: Number): string {
    return `${applicants}/${positions}`;
  }

}

// class Source extends DataSource<TeacherDashboardOfferData> {
//   constructor(private dataStream: Observable<TeacherDashboardOfferData[]>, private paginator: MatPaginator) {
//     super();
//   }

//   connect() {
//     console.log(this.paginator.pageIndex * this.paginator.pageSize);
//     return this.dataStream.pipe(map(data => {
//       console.log(this.paginator.pageIndex * this.paginator.pageSize);
//       return data.slice().splice(this.paginator.pageIndex * this.paginator.pageSize, this.paginator.pageSize)
//     }
//     ));
//   }

//   disconnect() {

//   }
// }
