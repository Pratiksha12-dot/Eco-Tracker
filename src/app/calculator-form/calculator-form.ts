import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-calculator-form',
  standalone: true,
  imports: [RouterModule, CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './calculator-form.html',
  styleUrls: ['./calculator-form.css']
})
export class CalculatorForm implements OnInit {
  ecoForm!: FormGroup;
  ecoScore: number | null = null;
  carbonFootprint: number = 0;

  // wizard controls
  progress = 0;
  currentStep = 1;   // 👉 start from step 1 (not 0)
  totalSteps = 5;    // 👉 matches number of steps in HTML

  // 🌟 Suggestions displayed in result card
  suggestedTips: string[] = [];
  userName: string = '';
  currentPage: any;

  // Options for each question (used in HTML)
  transportOptions = ['Car', 'Public Transport', 'Bicycle', 'Walking'];
  energySources = ['Electricity', 'Solar', 'Gas', 'Wind'];
  dietOptions = ['Vegetarian', 'Vegan', 'Pescatarian', 'Omnivore'];
  recycleItems = ['Plastic', 'Glass', 'Paper', 'Metal'];
  travelFrequency = ['Never', '1-2 times', '3-5 times', 'More than 5 times'];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    // 👤 Load user name
    const storedName = localStorage.getItem('fullName');
    this.userName = storedName || '';

    // ✅ Build form controls
    this.ecoForm = this.fb.group({
      transport: ['', Validators.required],
      energySources: [[], Validators.required],
      diet: ['', Validators.required],
      recycleItems: [[], Validators.required],
      airTravel: ['', Validators.required]
    });

    this.updateProgress();
  }

  // Wizard navigation
  nextStep() {
    if (this.isStepValid() && this.currentStep < this.totalSteps) {
      this.currentStep++;
      this.updateProgress();
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.updateProgress();
    }
  }

  updateProgress() {
    this.progress = Math.round((this.currentStep / this.totalSteps) * 100);
  }

  // Check if current step has a valid answer
  isStepValid(): boolean {
    const controls = ['transport', 'energySources', 'diet', 'recycleItems', 'airTravel'];
    const controlName = controls[this.currentStep - 1];
    const val = this.ecoForm.get(controlName)?.value;
    if (Array.isArray(val)) return val.length > 0;
    return !!val;
  }

  // Checkbox handler
  onCheckboxChange(event: any, controlName: string) {
    const currentValue = this.ecoForm.get(controlName)?.value || [];
    if (event.target.checked) {
      currentValue.push(event.target.value);
    } else {
      const index = currentValue.indexOf(event.target.value);
      if (index > -1) currentValue.splice(index, 1);
    }
    this.ecoForm.get(controlName)?.setValue(currentValue);
  }

  // ♻️ Eco impact calculation logic (unchanged)
  calculateEcoImpact(): void {
    if (this.ecoForm.invalid) {
      this.ecoForm.markAllAsTouched();
      return;
    }

    let score = 0;

    // 🚗 Transport
    if (this.ecoForm.value.transport === 'Car') score += 30;
    if (this.ecoForm.value.transport === 'Public Transport') score += 10;
    if (this.ecoForm.value.transport === 'Bicycle' || this.ecoForm.value.transport === 'Walking') score += 5;

    // ⚡ Energy
    if (this.ecoForm.value.energySources.includes('Gas')) score += 20;
    if (this.ecoForm.value.energySources.includes('Electricity')) score += 15;

    // 🍽 Diet
    if (this.ecoForm.value.diet === 'Omnivore') score += 25;
    if (this.ecoForm.value.diet === 'Vegetarian') score += 10;
    if (this.ecoForm.value.diet === 'Vegan') score += 5;

    // ✈ Air Travel
    if (this.ecoForm.value.airTravel === 'More than 5 times') score += 30;
    if (this.ecoForm.value.airTravel === '3-5 times') score += 20;
    if (this.ecoForm.value.airTravel === '1-2 times') score += 10;

    // ✅ Final eco score
    this.ecoScore = score;
    this.calculateFootprint();
    this.setSuggestedTips();

    const calculatorData = {
      transport: this.ecoForm.value.transport,
      energySources: this.ecoForm.value.energySources.join(','),
      diet: this.ecoForm.value.diet,
      recycleItems: this.ecoForm.value.recycleItems.join(','),
      airTravel: this.ecoForm.value.airTravel
    };

    // Save result to backend
    this.http.post('http://localhost:8088/api/calculator', calculatorData)
      .subscribe({
        next: () => {
          Swal.fire({
            title: 'Calculation Successful! 🎉',
            html: `
              <strong>Eco Score:</strong> ${this.ecoScore} <br>
              <strong>Carbon Footprint:</strong> ${this.carbonFootprint.toFixed(2)} kg CO₂
            `,
            icon: 'success',
            confirmButtonText: 'View Result',
            confirmButtonColor: '#28a745'
          }).then(() => {
            this.router.navigate(['/eco-result'], {
              queryParams: {
                score: this.ecoScore,
                footprint: this.carbonFootprint.toFixed(2)
              }
            });
          });
        },
        error: (error) => {
          console.error('Error submitting eco data:', error);
          Swal.fire({
            title: 'Error submitting calculation!',
            text: 'Please try again later.',
            icon: 'error',
            confirmButtonColor: '#d33'
          });
        }
      });
  }

  calculateFootprint() {
    this.carbonFootprint = this.ecoScore !== null ? this.ecoScore * 0.25 : 0;
  }

  setSuggestedTips() {
    if (this.ecoScore === null) return;
    if (this.ecoScore <= 30) {
      this.suggestedTips = [
        '🌍 Fantastic! You’re already living sustainably.',
        '💡 Share your eco habits to inspire friends.'
      ];
    } else if (this.ecoScore <= 60) {
      this.suggestedTips = [
        '🚴 Try cycling or walking more often.',
        '⚡ Switch to renewable energy sources.',
        '♻️ Increase recycling efforts at home.'
      ];
    } else {
      this.suggestedTips = [
        '✈️ Limit frequent air travel.',
        '🥗 Opt for plant-based meals more often.',
        '🚍 Use public transport instead of driving alone.'
      ];
    }
  }

  getResultClass() {
    if (this.ecoScore === null) return '';
    if (this.ecoScore <= 30) return 'excellent';
    if (this.ecoScore <= 60) return 'good';
    return 'improve';
  }

  getResultIcon() {
    if (this.ecoScore === null) return '';
    if (this.ecoScore <= 30) return 'fa-leaf';
    if (this.ecoScore <= 60) return 'fa-seedling';
    return 'fa-exclamation-triangle';
  }

  getEcoMessageTitle(): string {
    if (this.ecoScore === null) return '';
    if (this.ecoScore <= 30) return '🌱 Excellent Sustainability!';
    if (this.ecoScore <= 60) return '🌿 Good Effort!';
    return '🌍 Let\'s Do Better!';
  }

  getEcoMessageBody(): string {
    if (this.ecoScore === null) return '';
    if (this.ecoScore <= 30)
      return 'Your lifestyle has a low carbon impact. Keep inspiring others with your eco-friendly habits!';
    if (this.ecoScore <= 60)
      return 'You\'re on the right track! With a few tweaks, you can make an even bigger difference.';
    return 'Your carbon footprint is higher than average. Start small, and you’ll create a greener future.';
  }

  resetForm() {
    this.ecoForm.reset();
    this.ecoScore = null;
    this.carbonFootprint = 0;
    this.progress = 0;
    this.suggestedTips = [];
    this.currentStep = 1;  // reset wizard to step 1
  }
}
