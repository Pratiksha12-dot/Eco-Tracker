import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [RouterModule, CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './contact-us.html',
  styleUrls: ['./contact-us.css']
})
export class ContactUs implements OnInit {

  contactForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.maxLength(500)]]
    });
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      const contactData = this.contactForm.value;

      this.http.post('http://localhost:8088/api/contact', contactData)
        .subscribe({
          next: () => {
            Swal.fire({
              title: "Message Sent Successfully!",
              text: 'Thank you for reaching out. We will contact you soon.',
              icon: "success",
              confirmButtonText: "OK",
              confirmButtonColor: "#28a745",
              draggable: true
            }).then(() => {
              this.router.navigate(['/home']);
            });
            this.contactForm.reset();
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

    this.contactForm.markAllAsTouched();
  }
}
