import { Injectable, signal } from '@angular/core';
import { investmentInput } from './user-input/user-input.component';

export interface InvestmentResult {
  year: number;
  interest: number;
  valueEndOfYear: number;
  annualInvestment: number;
  totalInterest: number;
  totalAmountInvested: number;
}

@Injectable({
  providedIn: 'root',
})
export class InvestmentsService {
  private readonly _resultsData = signal<InvestmentResult[] | undefined>(
    undefined
  );

  get resultsData() {
    return this._resultsData.asReadonly();
  }

  calculateResults(data: investmentInput) {
    const { initialInvestment, annualInvestment, expectedReturn, duration } =
      data;
    const annualData = [];
    let investmentValue = initialInvestment;

    for (let i = 0; i < duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (expectedReturn / 100);
      investmentValue += interestEarnedInYear + annualInvestment;
      const totalInterest =
        investmentValue - annualInvestment * year - initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested: initialInvestment + annualInvestment * year,
      });
    }
    this._resultsData.set(annualData);
  }
}
