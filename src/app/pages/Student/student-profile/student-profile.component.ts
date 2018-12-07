import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material';
import { StudentprofileService, ProfileData } from '../../../services/studentprofile.service';
import { Observable } from 'rxjs';
import { map, switchMap, flatMap } from 'rxjs/operators';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import {MatChipInputEvent} from '@angular/material';

@Component({
  selector: 'app-student-profile',
  templateUrl: './student-profile.component.html',
  styleUrls: ['./student-profile.component.css']
})

export class StudentProfileComponent implements OnInit {
  displayedColumns: string[] = ['name', 'symbol'];
  dataSource: MatTableDataSource<ProfileData> = new MatTableDataSource();
  columns = ['Name','Branch', 'Year'];
  url: ""
  show: boolean;
  breakpoint!: number;
  hasFile = false;
  visible = true;
  selectable = true;
  removable = true;
  addOnBlur = true;
  readonly separatorKeysCodes: number[] = [ENTER, COMMA];
  skills = [{'name': 'python'},{'name':'angular'}];

  constructor(private studentProfile: StudentprofileService) { 
    this.url="";
    this.show=false;
  }
  
  ngOnInit() {
    const skills$ = this.studentProfile.fetchSkills().pipe(map(x=> Object.keys(x).map(y => { return {'name': y}})));
    skills$.subscribe(data=> this.skills.push(data));
    console.log(this.skills);
    //help pranav :()
    this.fetchProfilePicture();
    this.studentProfile.fetchData().pipe(
      map(data => Object.keys(data).map(key => {return {name: key, symbol: data[key]} })))
      .subscribe(data => { this.dataSource.data = data }) ;
    this.breakpoint = (window.innerWidth <= 400) ? 1 : 3;

  }

  fetchProfilePicture() {
    this.studentProfile.fetchProfilePic().subscribe(x=> { this.url=x; this.show = true});
  }
  
  get profilePic() {
    return this.studentProfile.fetchProfilePic();
  }

  // get skills() {
  //   return this.studentProfile.fetchSkills();
  // }
   
  onResize(event) {
    this.breakpoint = (event.target.innerWidth <= 400) ? 1 : 3;
  }

  onFileInput(event:any): void {
    const file = event.target.files[0];
    if(event.target.files && event.target.files[0]) {
      var reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (event) => {
        this.url = event.target.result;
      }
    }
  }

  add(event: MatChipInputEvent): void {
    const input = event.input;
    const value = event.value;

    // Add our skill
    if ((value || '').trim()) {
      this.skills.push({name: value.trim()});
    }

    // Reset the input value
    if (input) {
      input.value = '';
    }
  }

  remove(skill): void {
    const index = this.skills.indexOf(skill);

    if (index >= 0) {
      this.skills.splice(index, 1);
    }
  }

}
