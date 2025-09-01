import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-personal-info',
  imports: [RouterModule,ReactiveFormsModule,CommonModule,HttpClientModule],
  templateUrl: './personal-info.html',
  styleUrl: './personal-info.css'
})
export class PersonalInfo implements OnInit {
 carbonForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private http: HttpClient) {}

  ngOnInit() {
    this.carbonForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onPersonalInfoSubmit() {
    if (this.carbonForm.valid) {
      const fullName = this.carbonForm.get('name')?.value;
      localStorage.setItem('fullName', fullName); // store in browser storage

      // navigate to calculator form
      this.router.navigate(['/calculatorforms']);

      const personalData = this.carbonForm.value;
      this.http.post('http://localhost:8088/api/personalInfo',personalData)
      .subscribe({
        next:() =>{
           Swal.fire({
                        title: "Details saved Successfully!",
                        icon: "success",
                        confirmButtonText: "OK",
                        confirmButtonColor: "#28a745",
                        draggable: true
                      }).then(() => {
                        this.router.navigate(['/calculatorforms']);
                      });
                      this.carbonForm.reset();
        },
        error: (error) => {
                    console.error('Error submitting contact form:', error);
                    Swal.fire({
                      title: 'Error submitting form!',
                      text: 'Please try again later.',
                      icon: 'error',
                      confirmButtonColor: '#d33'
                    });
                  }
                });
      }
      this.carbonForm.markAllAsTouched();
    }
}
