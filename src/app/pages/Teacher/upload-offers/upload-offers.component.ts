import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormControl, Validators, AbstractControl } from '@angular/forms';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS } from '@angular/material/core';
import { AngularFireDatabase } from 'angularfire2/database';
import { AngularFireStorage } from 'angularfire2/storage';
import { MatAutocompleteSelectedEvent, MatChipInputEvent, ThemePalette, MatSnackBar} from '@angular/material';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { Observable, of } from 'rxjs';
import { map, startWith, switchMap, filter, first } from 'rxjs/operators';
import { AuthService } from '../../../services/auth.service';
import * as moment from 'moment';
import 'moment/locale/en-gb';

export const DATE_FORMAT = {
  parse: {
    dateInput: 'LL',
  },
  display: {
    dateInput: 'LL',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

const VALID_STYLE = { };
const INVALID_STYLE = { backgroundColor: '#F44336', color: '#FFFFFF' };


@Component({
  selector: 'app-upload-offers',
  templateUrl: './upload-offers.component.html',
  styleUrls: ['./upload-offers.component.css'],
  providers: [{provide: MAT_DATE_FORMATS, useValue: DATE_FORMAT}]
})
export class UploadOffersComponent implements OnInit {
  nameControl = new FormControl('', [Validators.required]);
  durationControl = new FormControl('', [Validators.required]);
  dateControl = new FormControl(moment(), [Validators.required,
                                            UploadOffersComponent.dateValidator]);
  nPositionsControl = new FormControl('', [Validators.required]);

  disableSubmit: boolean = false;
  fields: string[] = [];
  fieldToUID: Observable<Map<string, string>>;
  invalidFields: string[] = [];
  fieldSelectable = true;
  fieldRemovable = true;
  fieldAddOnBlur = false;
  _validField = new Map<string, boolean>();
  allFields: Observable<Set<string>> = of(new Set());
  filteredFields: Observable<Set<string>>;
  separatorKeysCodes: number[] = [COMMA, ENTER];
  fieldControl = new FormControl('', [this.hasFieldValidator.bind(this)]);

  prereqs: string[] = [];
  prereqSelectable = true;
  prereqRemovable = true;
  prereqAddOnBlur = false;
  allPrereqs: Observable<Set<string>> = of(new Set());
  filteredPrereqs: Observable<Set<string>>;
  prereqControl = new FormControl('', [this.hasPrereqValidator.bind(this)]);

  pdf: File | null = null;

  @ViewChild('fieldInput') fieldInput!: ElementRef;
  @ViewChild('prereqInput') prereqInput!: ElementRef;

  static dateValidator(control: AbstractControl): {[key: string]: any} | null {
    return moment(control.value).isValid() ? null : {'invalidDate': {value: control.value}};
  }

  constructor(adapter: DateAdapter<MomentDateAdapter>, private db: AngularFireDatabase,
    private authService: AuthService, private storage: AngularFireStorage, private snackbar: MatSnackBar) {
    adapter.setLocale('en-gb');

    this.fieldToUID = db.list('branches').snapshotChanges().pipe(
      map(branches => new Map(branches.map(
        branch => [(branch.payload.val() as BranchData).name.toLowerCase(), branch.payload.key || ''] as [string, string]
        ))));

    this.allFields = this.fieldToUID.pipe(map(branches => new Set(branches.keys())));

    this.filteredFields = this.tagFilter(this.fieldControl, this.allFields, this.fields);

    this.allPrereqs = db.list<OfferData>('offers').valueChanges().pipe(
      map(offers => [].concat.apply([], offers.map(offer => offer.prerequisites.toLowerCase().split(/\s*,\s*/))))
    );

    this.filteredPrereqs = this.tagFilter(this.prereqControl, this.allPrereqs, this.prereqs);
  }

  private tagFilter(control: FormControl, collection: Observable<Set<string>>, ignore: string[]) {
    return control.valueChanges.pipe(
      startWith(null),
      switchMap(_partial => {
        const partial = (_partial || '').toLowerCase();
        return collection.pipe(map(
          ref => new Set<string>(Array.from(ref.values()).filter(item => item.includes(partial) && !ignore.includes(item)))
        ));
      }
      )
    );
  }

  dateFilter(m: moment.Moment): boolean {
    return m.isSameOrAfter(moment(), 'day');
  }

  get nameInvalidReason(): string {
    return 'Enter the project name to continue';
  }

  get durationInvalidReason(): string {
    return 'Enter the project duration to continue';
  }

  get dateInvalidReason(): string {
    if (this.dateControl.hasError('invalidDate')) {
      return 'Enter a valid date to continue';
    } else if (this.dateControl.hasError('matDatepickerFilter')) {
      return `The date must be same as or after ${moment().format('LL')}`;
    }
    return 'Enter a date to continue';
  }

  hasFieldValidator(control: AbstractControl): {[key: string]: any} | null {
    return this.fields.length > 0 ? null : {'emptyField': ''};
  }

  hasPrereqValidator(control: AbstractControl): {[key: string]: any} | null {
    return this.prereqs.length > 0 ? null : {'emptyPrereq': ''};
  }

  get fieldInvalidReason(): string {
    if (this.fieldControl.hasError('invalidField')) {
      const invalidFields = this.fieldControl.getError('invalidField');
      const message = invalidFields.length === 1 ? 'is not a valid field' : 'are not valid fields';
      return `${invalidFields.join(', ')} ${message}.`;
    }
    return 'Enter a field to continue';
  }

  get prereqInvalidReason(): string {
    return 'Enter a prerequisite to continue';
  }

  get nPositionsInvalidReason(): string {
    return 'Enter the number of positions available to continue';
  }

  private removeHelper(s: string, A: string[]): void {
    const index = A.indexOf(s);
      if (index >= 0) {
        A.splice(index, 1);
      }
  }

  removeField(field: string): void {
    this.removeHelper(field, this.fields);
    this.removeHelper(field, this.invalidFields);
    if (this.invalidFields.length > 0) {
      this.fieldControl.setErrors({'invalidField': this.invalidFields});
    } else {
      this.fieldControl.updateValueAndValidity();
    }
  }

  removePrereq(prereq: string): void {
    this.removeHelper(prereq, this.prereqs);
    this.prereqControl.updateValueAndValidity();
  }

  private resetHelper(elem: ElementRef, control: FormControl): void {
    elem.nativeElement.value = '';
    control.setValue(null);
  }

  private addHelper(event: MatChipInputEvent, elem: ElementRef, control: FormControl): void {
    if (event.input) {
      event.input.value = '';
    }
    this.resetHelper(elem, control);
  }

  addField(event: MatChipInputEvent): void {
    if ((event.value || '').trim()) {
      const f = event.value.trim().toLowerCase();
      this.fields.push(f);
      this.validFieldObservable(f).subscribe(valid => {
        if (!valid) {
          this.invalidFields.push(f);
          this.fieldControl.setErrors({'invalidField': this.invalidFields});
        }
      });
    }

    this.addHelper(event, this.fieldInput, this.fieldControl);
  }

  addPrereq(event: MatChipInputEvent): void {
    if ((event.value || '').trim()) {
      this.prereqs.push(event.value.trim().toLowerCase());
    }
    this.addHelper(event, this.prereqInput, this.prereqControl);
  }

  private selectHelper(event: MatAutocompleteSelectedEvent, A: string[], elem: ElementRef, control: FormControl): void {
    A.push(event.option.viewValue.trim());
    this.resetHelper(elem, control);
  }

  selectedField(event: MatAutocompleteSelectedEvent): void {
    this.selectHelper(event, this.fields, this.fieldInput, this.fieldControl);
    setTimeout(() => {
      if (this.invalidFields.length > 0) {
        this.fieldControl.setErrors({'invalidField': this.invalidFields});
      }
    }, 200);
  }

  selectedPrereq(event: MatAutocompleteSelectedEvent): void {
    this.selectHelper(event, this.prereqs, this.prereqInput, this.prereqControl);
  }

  private validFieldObservable(field: string): Observable<boolean> {
    return this.allFields.pipe(map(fields => fields.has(field) ));
  }

  private validField(field: string): boolean {
    if (this._validField.has(field)) {
      return (this._validField.get(field) as boolean);
    }
    this.validFieldObservable(field).subscribe(valid => this._validField.set(field, valid));
    return true;
  }

  fieldStyle(field: string): {[key: string]: any} {
    return this.validField(field) ? VALID_STYLE : INVALID_STYLE;
  }

  fileSelected(file: File) {
    this.pdf = file;
  }
  
  openSnackBar(message: string, action: string) {
    this.snackbar.open(message, action, {
      duration: 3000
    });
  }

  submit(description: string, questionnaire: string): void {
    let confirm = window.confirm("Are you sure you want to upload this offer?");
    if (confirm) {
      this.disableSubmit = true;
            if (this.nameControl.valid && this.durationControl.valid && this.dateControl.valid
          && this.nPositionsControl.valid && this.fieldControl.valid) {
      this.fieldToUID.pipe( first(),
        map(fieldToUID => this.fields.map(x => fieldToUID.get(x))
        .reduce((o, key) => ({...o, [key as string]: true}), {})))
        .subscribe(fields =>
          this.authService.uid.subscribe(tUID =>
            this.db.list('offers').push(
              {
                branch: fields,
                desc: description,
                duration: this.durationControl.value,
                positions: this.nPositionsControl.value,
                pdf: (this.pdf || {name: null}).name,
                prerequisites: this.prereqs.join(', '),
                questionnaire: questionnaire,
                status:
                  {active: true, applied_students: {}, date:  this.dateControl.value.format('LL')},
                teacherUID: tUID,
                title: this.nameControl.value,
              }).then(oUID => {
                  if (this.pdf) {
                    this.storage.ref(`offers/${oUID.key}/${this.pdf.name}`).put(this.pdf);
                  }
                  // TODO: implement as cloud function
                  Object.keys(fields).forEach(field => {
                    const offerRef = this.db.object(`branches/${field}/offers`);
                    offerRef.valueChanges().pipe(first(null, {})).subscribe(data => offerRef.update({...data, [oUID.key as string]: true}));
                    const teacherRef = this.db.object(`branches/${field}/teachers`);
                    teacherRef.valueChanges().pipe(first(null, {})).subscribe(data => {
                      if (!(data || {}).hasOwnProperty(tUID || 'FATAL_ERROR_IN_UPLOAD_OFFER')) {
                        teacherRef.update({...data, [tUID as string]: true});
                      }
                    });
                  });
                
                this.disableSubmit = false;
                this.openSnackBar('Uploaded offer successfully!', 'Close');

                });
              )
          )
        }
    }
  }

  ngOnInit() {
  }

}

interface BranchData {
  name: string;
}

interface OfferData {
  prerequisites: string;
}

interface ChildData { [key: string]: any; }


      // const fieldUIDs$ = this.fieldToUID.pipe(map(uids => this.fields.map(x => uids.get(x))));
      // const update$ = zip(fieldUIDs$, this.auth.uid).pipe(map(([fuids, tuid]) => {
      //   return {
      //     updates: {
      //       branch: fuids.reduce((o, key) => {...o, [`${key}`]: true}, {}),
      //       desc: description,
      //       duration: this.durationControl.value,
      //       positions: this.nPositionsControl.value,
      //       prerequisites: this.prereqs.join(', '),
      //       status: {active: true, date:  this.dateControl.value.format('LL')},
      //       teacherUID: tuid,
      //       title: title
      //     },
      //     updatePath: '/offers',
      //     pdfFile: this.pdf,
      //     pdfPath: 'path'
      //   };
      // }))