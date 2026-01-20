import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { customValidator, passwordValidator } from '../validator/checkEx27.validator';

@Component({
  selector: 'app-forms-reactive',
  standalone: false,
  templateUrl: './forms-reactive.html',
  styleUrl: './forms-reactive.css',
})
export class FormsReactive {
  // public regForm: FormGroup = new FormGroup({
  //   name: new FormControl(''),
  //   email: new FormControl(''),
  //   password: new FormControl(''),
  //   rePassword: new FormControl(''),
  // });
  public regForm!: FormGroup;   // 👈 CHỈ KHAI BÁO

  constructor(private _formBuilder: FormBuilder) {}
  ngOnInit(): void {
    this.regForm = this._formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(2), customValidator(/\@|\#|\$|\%|\^|\&/g)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rePassword: ['', [Validators.required, Validators.minLength(6)]],
    }, {validators: passwordValidator});
  }

  get name(){
    return this.regForm.get('name');
  }
  get email(){
    return this.regForm.get('email');
  }
  get password(){
    return this.regForm.get('password');
  }
  get rePassword(){
    return this.regForm.get('rePassword');
  }
  setDefaultValues(){
    this.regForm.patchValue({
      name: 'Ngọc Khuyến',
      email: 'ngockhuyen@example.com'
    });
  }
}
