import { Component } from '@angular/core';
import { Student } from '../classes/student';

@Component({
  selector: 'app-forms',
  standalone: false,
  templateUrl: './forms.html',
  styleUrl: './forms.css',
})
export class Forms {
  studentModel = new Student("Ngọc Khuyến","ngockhuyen@example.com","0123456789","Angular","morning");
  errFlag = false;
  agree = false;
  submitted = false;
  courses = ['Angular', 'Python', 'JavaScript', 'React'];

  validateCourse(value:any):void {
    if (value === 'none') {
      this.errFlag = true;
    } else {
      this.errFlag = false;
    }
  }
  onSubmit(): void {
    this.submitted = true;
    if (this.studentModel.course === 'none') {
      this.errFlag = true;
    }
    if (!this.errFlag && this.agree) {
      console.log("Form Submitted!", this.studentModel);
    }
  }
}
