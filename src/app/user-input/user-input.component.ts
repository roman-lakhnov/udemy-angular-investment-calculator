import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentsService } from '../investments.service';

const initialInvestmentInput = {
  initialInvestment: 0,
  annualInvestment: 0,
  expectedReturn: 5,
  duration: 10,
};

export type investmentInput = typeof initialInvestmentInput;
export type FormDataKey = keyof FormData;

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css',
})
export class UserInputComponent {
  investmentsService = inject(InvestmentsService);
  formData = signal<investmentInput>(initialInvestmentInput);

  onSubmit() {
    const formData: investmentInput = {
      initialInvestment: this.formData().initialInvestment,
      annualInvestment: this.formData().annualInvestment,
      expectedReturn: this.formData().expectedReturn,
      duration: this.formData().duration,
    };
    this.investmentsService.calculateResults(formData);
    this.formData.set({ ...initialInvestmentInput });
  }
}
