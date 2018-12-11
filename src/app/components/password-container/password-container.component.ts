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
	panelOpenState = false;
	form: FormGroup;

  constructor(private auth: AuthService, fb: FormBuilder) {
    this.form = fb.group({
      password: ['', Validators.minLength(9)],
      confirmPassword: ['', Validators.required]
    }, {
      validator: Validation.MatchPassword 
    })
  }

  ngOnInit() {
  }

  onSubmit() {
    let confirm = window.confirm("Are you sure you want to change your password?");
    if (confirm) {
	  	this.auth.changePassword(this.form.value.password);
	    console.log(this.form.value.password)
	  }	
	}
}
