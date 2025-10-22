import { Injectable, signal, computed } from '@angular/core';
import { CurrencyRate } from '../interface/rate';



@Injectable({ providedIn: 'root' })
export class RateService {
rateData = signal<CurrencyRate | null>(null);
  base = signal<string>('USD');
  target = signal<string>('EGP');
}