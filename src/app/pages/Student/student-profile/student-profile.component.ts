import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material';
import { StudentprofileService, ProfileData } from '../../../services/studentprofile.service';
import { Observable } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-student-profile',
  templateUrl: './student-profile.component.html',
  styleUrls: ['./student-profile.component.css']
})

export class StudentProfileComponent implements OnInit {
  displayedColumns: string[] = ['name', 'symbol'];
  dataSource: MatTableDataSource<ProfileData> = new MatTableDataSource();
  skills = ['HTML','CSS','JS'];
  columns = ['Name','Branch', 'Year'];
  
  constructor(private studentProfile: StudentprofileService) { }
  
  ngOnInit() {
    this.studentProfile.fetchData().pipe(
      map(data => Object.keys(data).map(key => {return {name: key, symbol: data[key]} })))
      .subscribe(data => { console.log(data); this.dataSource.data = data }) ;
  }

  get profilePic() {
    return this.studentProfile.fetchProfilePic();
  }

}
