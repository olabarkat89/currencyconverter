import { Component, inject, signal } from '@angular/core';
import { RateService } from '../../service/rate.service';
import { ApiService } from '../../service/Api.service';
import { Router } from '@angular/router';
import { take } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-home-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  exchangeForm!: FormGroup
  private router = inject(Router);
  private fb = inject(FormBuilder);
  readonly currencyService = inject(RateService);
  public api = inject(ApiService);
  Result = signal<any>({});
isLoading = signal(false);

  readonly currencies = ['USD', 'EUR', 'EGP', 'GBP', 'SAR', 'AED'];
  ngOnInit() {
    this.exchangeForm = this.fb.group({
      base: [this.currencyService.base(), Validators.required],
      target: [this.currencyService.target(), Validators.required],
      amount: [1, Validators.required],

    });
  }
  swapCurrencies() {
    const base = this.exchangeForm.get('base')!.value;
    const target = this.exchangeForm.get('target')!.value;

    this.exchangeForm.patchValue({ base: target, target: base });
  }
  Sync() {
    this.currencyService.base.set(this.exchangeForm.get('base')!.value);
    this.currencyService.target.set(this.exchangeForm.get('target')!.value);
  this.isLoading.set(true);

    this.api.exchange(this.exchangeForm.value).subscribe((res: any) => {
        this.isLoading.set(false);

      this.currencyService.rateData.set({
        base: res.base_code,
        target: res.target_code,
        rate: res.conversion_rate,

      });
      this.Result.set({
        base_code: res.base_code,
        target_code: res.target_code,
        conversion_rate: res.conversion_rate,
        result: parseFloat(res.conversion_rate.toFixed(2))
      });
    });

  }
  Convert() {
    const data = this.currencyService.rateData();
    if (!data) {
      alert('Please Sync first!');
      return;
    }

    const selectedBase = this.exchangeForm.value.base;
    const selectedTarget = this.exchangeForm.value.target;

    if (data.base !== selectedBase || data.target !== selectedTarget) {
      alert('Currencies changed. Please Sync again!');
      return;
    }

    const amount = this.exchangeForm.value.amount;
    const resultValue = amount * data.rate;
    this.Result.set({
      base_code: selectedBase,
      target_code: selectedTarget,
      conversion_rate: data.rate,
      amount: amount,
      result: parseFloat(resultValue.toFixed(2))
    });
  }


  Details() {
    this.router.navigate([`/${this.exchangeForm.get('base')!.value}`])
  }
}

