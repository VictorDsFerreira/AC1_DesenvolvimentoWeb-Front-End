import { Component } from '@angular/core';

@Component({
  selector: 'app-conversor-temperatura',
  standalone: false,
  templateUrl: './conversor-temperatura.html',
  styleUrl: './conversor-temperatura.css'
})
export class ConversorTemperatura {
  celsius: number | null = null;

  fahrenheit: number | null = null;
  kelvin: number | null = null;

  constructor() { }

  converter(): void {
    if (this.celsius === null || this.celsius.toString() === '') {
      alert('Por favor, insira um valor para a temperatura em Celsius.');
      this.fahrenheit = null;
      this.kelvin = null;
      return;
    }
    
    this.fahrenheit = (this.celsius * 9/5) + 32;

    this.kelvin = this.celsius + 273.15;
  }
}
