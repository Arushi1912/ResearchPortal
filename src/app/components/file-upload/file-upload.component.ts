import { Component, OnInit, ViewChild, ElementRef, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.css']
})
export class FileUploadComponent implements OnInit {

  @ViewChild('fileName') fileName!: ElementRef;
  @Output() fileSelected: EventEmitter<File | null> = new EventEmitter();
  hasFile = false;

  constructor() { }

  ngOnInit() {
  }

  onFileInput(event: HTMLInputEvent): void {
    if (event.target.files && event.target.files.length > 0) {
      this.fileName.nativeElement.value = event.target.files[0].name;
      this.fileSelected.emit(event.target.files[0]);
      this.hasFile = true;
    }
  }

  clear(): void {
    this.fileName.nativeElement.value = '';
    this.fileSelected.emit(null);
    this.hasFile = false;
  }

}

interface HTMLInputEvent extends Event {
    target: HTMLInputElement & EventTarget;
}
