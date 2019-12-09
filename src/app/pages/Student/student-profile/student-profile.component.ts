import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material';
import { StudentprofileService, ProfileData } from '../../../services/studentprofile.service';
import { AngularFireStorage } from '@angular/fire/storage';
import { AngularFireDatabase } from '@angular/fire/database';
import { Observable } from 'rxjs';
import { map, finalize } from 'rxjs/operators';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import {MatChipInputEvent} from '@angular/material';
import { AuthService } from '../../../services/auth.service';


@Component({
  selector: 'app-student-profile',
  templateUrl: './student-profile.component.html',
  styleUrls: ['./student-profile.component.css']
})

export class StudentProfileComponent implements OnInit {
  displayedColumns: string[] = ['name', 'symbol'];
  dataSource: MatTableDataSource<ProfileData> = new MatTableDataSource();
  columns = ['Name', 'Branch', 'Year'];
  url: any;
  show: boolean;
  breakpoint!: number;
  file: any;
  hasFile = false;
  visible = true;
  selectable = true;
  removable = true;
  disableUpload = true;
  addOnBlur = true;
  mode = 'determinate';
  uploadPercent?: Observable<number | undefined>;
  downloadURL?: Observable<string>;
  progressBarValue = '';
  setProgressBar = false;
  readonly separatorKeysCodes: number[] = [ENTER, COMMA];
  skills: any[] = [];

  constructor(private studentProfile: StudentprofileService,
              private authService: AuthService,
              public afStorage: AngularFireStorage,
              private db: AngularFireDatabase) {
    this.url = '';
    this.show = false;
  }

  ngOnInit() {
    const skills$ = this.studentProfile.fetchSkills().pipe(map(x => x ? Object.keys(x).map(y => ({'name': y})) : null));
    skills$.subscribe(x => {this.skills = []; x ? x.forEach(y => this.skills.push(y)) : null; });
    this.fetchProfilePicture();
    this.studentProfile.fetchData().pipe(
      map(data => Object.keys(data).map(key => ({name: key, symbol: data[key]}))))
      .subscribe(data => { this.dataSource.data = data; }) ;
    this.breakpoint = (window.innerWidth <= 400) ? 1 : 3;

  }

  fetchProfilePicture() {
    this.studentProfile.fetchProfilePic().subscribe(x => { this.url = x; this.show = true; });
  }

  get profilePic() {
    return this.studentProfile.fetchProfilePic();
  }

  onResize(event: UIEvent) {
    this.breakpoint = ((event.target as Window).innerWidth <= 400) ? 1 : 3;
  }

  onFileInput(onInputEvent: Event): void {
    const target = onInputEvent.target as HTMLInputElement & EventTarget;
    const file = (target.files || [{}] )[0];
    if (target.files && target.files[0]) {
      const reader = new FileReader();
      reader.readAsDataURL(target.files[0]);
      reader.onload = (onLoadEvent) => {
        this.url = (onLoadEvent.target as FileReader).result;
      };
      this.file = target.files[0];
      this.disableUpload = false;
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

  remove(skill: {name: string}): void {
    const index = this.skills.indexOf(skill);

    if (index >= 0) {
      this.skills.splice(index, 1);
    }
  }

  uploadProfilePic() {
   this.setProgressBar = true;
   this.authService.uid.subscribe(sUID => this.uploadPicture(sUID));
  }

  uploadPicture(sUID: any) {
   const path = `users/students/${sUID}/photoURL`;
   const ref = this.afStorage.ref(path);
   console.log(this.file);
     if (this.file) {
           const task = ref.put(this.file);
           this.uploadPercent = task.percentageChanges();
           task.snapshotChanges().pipe(
                finalize(() => {
                  this.downloadURL = ref.getDownloadURL();
                  this.updateDB(sUID, this.downloadURL);
                })
            ).subscribe();
          this.uploadPercent.subscribe((value) => {
            if (value) {
              this.progressBarValue = value.toFixed(2);
            }
      });
    }
  }

  updateDB(sUID: any, dURL: Observable<string>) {
    dURL.subscribe(x => {
      const updates = {
        [`users/${sUID}/photoURL`]: x
        };
      this.db.object(`/`).update(updates);
      });
  }

  submitSkills() {
    const skills = this.skills.map(skill => ({ [skill.name]: true }));
    const obj = {};
    skills.forEach(x => Object.assign(obj, x));
    this.authService.uid.subscribe(sUID => {
      const updates = {
        [`users/${sUID}/skills`]: obj
      };
      this.db.object(`/`).update(updates);
    });
  }
}
