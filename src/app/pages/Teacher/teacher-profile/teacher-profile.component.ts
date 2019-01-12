import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material';
import { TeacherprofileService, ProfileData } from '../../../services/teacherprofile.service';
import { AngularFireStorage } from 'angularfire2/storage';
import { AngularFireDatabase } from 'angularfire2/database';
import { Observable } from 'rxjs';
import { map, finalize } from 'rxjs/operators';
import {COMMA, ENTER} from '@angular/cdk/keycodes';
import {MatChipInputEvent} from '@angular/material';
import { AuthService } from '../../../services/auth.service';


@Component({
  selector: 'app-teacher-profile',
  templateUrl: './teacher-profile.component.html',
  styleUrls: ['./teacher-profile.component.css']
})

export class TeacherProfileComponent implements OnInit {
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
  addOnBlur = true;
  disableUpload = true;
  mode = 'determinate';
  uploadPercent?: Observable<number | undefined>;
  downloadURL?: Observable<string>;
  progressBarValue = '';
  setProgressBar = false;
  readonly separatorKeysCodes: number[] = [ENTER, COMMA];
  interests: any[] = [];

  constructor(private teacherprofile: TeacherprofileService,
              private authService: AuthService,
              public afStorage: AngularFireStorage,
              private db: AngularFireDatabase
            ) {
    this.url = '';
    this.show = false;
  }

  ngOnInit() {
    const interests$ = this.teacherprofile.fetchInterests().pipe(map(x => x ? Object.keys(x).map(y => ({'name': y})) : null));
    interests$.subscribe(x => x ? x.forEach(y => this.interests.push(y)) : null);
    this.fetchProfilePicture();
    this.teacherprofile.fetchData().pipe(
      map(data => Object.keys(data).map(key => ({name: key, symbol: data[key]}))))
      .subscribe(data => { this.dataSource.data = data; }) ;
    this.breakpoint = (window.innerWidth <= 400) ? 1 : 3;

  }


  fetchProfilePicture() {
    this.teacherprofile.fetchProfilePic().subscribe(x => { this.url = x; this.show = true; });
  }

  get profilePic() {
    return this.teacherprofile.fetchProfilePic();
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

    // Add our interest
    if ((value || '').trim()) {
      this.interests.push({name: value.trim()});
    }

    // Reset the input value
    if (input) {
      input.value = '';
    }
  }

  remove(interest: {name: string}): void {
    const index = this.interests.indexOf(interest);

    if (index >= 0) {
      this.interests.splice(index, 1);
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

  submitInterests() {
    const interests = this.interests.map(interest => ({ [interest.name]: true }));
    const obj = {};
    interests.forEach(x => Object.assign(obj, x));
    this.authService.uid.subscribe(sUID => {
      const updates = {
        [`users/${sUID}/interests`]: obj
      };
      this.db.object(`/`).update(updates);
      this.interests = [];
    });
  }
}

  // TODO rebase
   // const id: Observable<string> = route.params.map(user => user.id);
   //   const url: Observable<string> = route.url.map(segments => segments.join(''));
   //   const user = route.data.map(d => d.user);
