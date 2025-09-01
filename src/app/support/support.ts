import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [RouterModule,CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './support.html',
  styleUrls: ['./support.css']
})
export class Support implements OnInit {

  supportForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.supportForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required, Validators.maxLength(50)]],
      help: ['', [Validators.required, Validators.maxLength(200)]]
    });
  }

  onSubmit(): void {
    if (this.supportForm.valid) {
      const supportData = this.supportForm.value;

      this.http.post('http://localhost:8088/api/support', supportData)
        .subscribe({
          next: (response) => {
            Swal.fire({
              title: "Message Sent Successfully!",
              text: 'Our team will get back to you shortly.',
              icon: "success",
              confirmButtonText: "OK",
              confirmButtonColor: "#28a745",
              draggable: true
            }).then(() => {
              this.router.navigate(['/home']);
            });
            this.supportForm.reset();
          },
          error: (error) => {
            console.error('Error submitting support Form:', error);
            Swal.fire({
              title: 'Error submitting form!',
              text: 'Please try again later.',
              icon: 'error',
              confirmButtonColor: '#d33'
            });
          }
        });

   
       this.supportForm.markAllAsTouched();
    }
  }
}
