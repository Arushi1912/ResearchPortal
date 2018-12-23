import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormControl, Validators, AbstractControl, FormBuilder, FormGroup } from '@angular/forms';
import { Validation } from '../../validations/validations';

@Component({
  selector: 'app-password-container',
  templateUrl: './password-container.component.html',
  styleUrls: ['./password-container.component.css']
})
export class PasswordContainerComponent implements OnInit {
	panelOpenState: boolean = false;
	form: FormGroup;
  hide: boolean = false;
  hide_: boolean = false;
  constructor(private auth: AuthService, fb: FormBuilder) {
    this.form = fb.group({
      password: ['', Validators.minLength(9)],
      confirmPassword: ['', Validators.required],
      currentPassword: ['', Validators.required]
    }, {
      validator: Validation.MatchPassword
    })
  }

  ngOnInit() {
  }

  onSubmit() {
    let confirm = window.confirm("Are you sure you want to change your password?");
    if (confirm) {
      this.checkCurrentPassword();
	  }	
	}

  checkCurrentPassword() {
    this.auth.reAuthenticateAndChangePassword(this.form.value.currentPassword,this.form.value.password);
  }

}
