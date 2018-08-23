import { Component, OnInit } from '@angular/core';
import { StudentprofileService } from '../../../services/studentprofile.service';
import { Observable, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

export interface PeriodicElement {
  name: string;
  symbol: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {name: 'Name', symbol: 'Arsh Jain'},
  {name: 'Branch', symbol: 'dasdas'},
  {name: 'Year', symbol: '2nd'},

];

@Component({
  selector: 'app-student-profile',
  templateUrl: './student-profile.component.html',
  styleUrls: ['./student-profile.component.css']
})

export class StudentProfileComponent implements OnInit {
  displayedColumns: string[] = ['name', 'symbol'];
  dataSource = ELEMENT_DATA;
  skills = ['HTML','CSS','JS'];
  
  constructor(private studentProfile: StudentprofileService) { }
  
  ngOnInit() {
    this.studentProfile.thFunc().subscribe((action) => {
      console.log(action);
    })
  }

}
