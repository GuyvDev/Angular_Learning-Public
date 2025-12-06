import { Component, OnInit } from '@angular/core';
import { IdInfoClass } from '../idInfoClass';
import { FormGroup } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { Validators } from '@angular/forms';
import { ValidationService } from '../validation.service';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.css']
})
export class LoginFormComponent implements OnInit {
  model: IdInfoClass;
  idForm: FormGroup;
  formModelProps = [];
  submitted: boolean;

  constructor() { }

  ngOnInit() {
    this.model = new IdInfoClass( 'Enter Username ', 'example@example.com');

    const formModel = {};
    let validators = [ Validators.required ];
    for (const prop of Object.keys(this.model)) {
      if (prop.indexOf('email') !== -1) validators.push(ValidationService.emailValidator);
      formModel[prop] = new FormControl(this.model[prop], validators);
      this.formModelProps.push(prop);
    }
    this.idForm = new FormGroup(formModel);
  }

  submit() {
    this.submitted = true;
  }
}