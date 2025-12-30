import { Component, inject } from '@angular/core';
import { InvestmentsService } from '../investments.service';

@Component({
  selector: 'app-investment-results',
  standalone: false,
  templateUrl: './investment-results.component.html',
  styleUrl: './investment-results.component.css',
})
export class InvestmentResultsComponent {
  investmentService = inject(InvestmentsService);
  results = this.investmentService.resultsData;
}
