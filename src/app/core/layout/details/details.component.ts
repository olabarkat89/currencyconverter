import { Component, inject, signal } from '@angular/core';
import { ApiService } from '../../service/Api.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.scss'
})
export class DetailsComponent {
  public api = inject(ApiService);
  private route = inject(ActivatedRoute);
  baseCurrency: string = 'USD';
  today = signal<string>('')
  lastmonth = signal<string>('')
  chartOptions: any = {
    series: [
      {
        name: 'Loading...',
        data: []
      }
    ],
    chart: {
      type: 'line',
      height: 350
    },
    dataLabels: {
      enabled: false
    },
    stroke: {
      curve: 'smooth'
    },
    title: {
      text: ` `,
      align: 'left'
    },
    xaxis: {
      categories: []
    }
  };

  ngOnInit() {
    this.getCuurency();
    this.getData();
  }

  getCuurency() {
    this.baseCurrency = this.route.snapshot.paramMap.get('base') || 'USD';
  }

  getData() {
    const now = new Date();
    const yy = now.getFullYear().toString();
    const mm = (now.getMonth() + 1).toString().padStart(2, '0');
    const lw = (now.getDate() - 7).toString().padStart(2, '0');
    const dd = now.getDate().toString().padStart(2, '0');

    this.today.set(`${yy}-${mm}-${dd}`);
    this.lastmonth.set(`${yy}-${mm}-${lw}`);
    this.api.getHistory(this.today(), this.lastmonth(), this.baseCurrency).subscribe((res: any) => {
      this.prepareChart(res.rates);
    });
  }

  prepareChart(rates: any) {
    const labels: string[] = [];
    const values: number[] = [];

    for (const date in rates) {
      if (rates.hasOwnProperty(date)) {
        labels.push(date);
        const currencyKey = Object.keys(rates[date])[0];
        values.push(rates[date][currencyKey]);
      }
    }

    this.chartOptions.series = [
      {
        name: this.baseCurrency,
        data: values
      }
    ];

    this.chartOptions.xaxis = {
      categories: labels
    };
  }
}
