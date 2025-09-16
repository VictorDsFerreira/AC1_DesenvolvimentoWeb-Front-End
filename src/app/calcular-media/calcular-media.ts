import { Component } from '@angular/core';

@Component({
  selector: 'app-calcular-media',
  standalone: false,
  templateUrl: './calcular-media.html',
  styleUrl: './calcular-media.css'
})
export class CalcularMedia {
  ac1: number | null = null;
  ac2: number | null = null;
  ag: number | null = null;
  af: number | null = null;

  mediaFinal: number | null = null;
  status: string = '';

  constructor() { }

  calcularMedia(): void {

    if (this.ac1 === null || this.ac2 === null || this.ag === null || this.af === null) {
      alert('Por favor, preencha todas as notas antes de calcular.');
      return;
    }

    const media = (this.ac1 * 0.15) + (this.ac2 * 0.30) + (this.ag * 0.10) + (this.af * 0.45);

    this.mediaFinal = media;

    if (this.mediaFinal >= 5) {
      this.status = 'Aprovado';
    } else {
      this.status = 'Reprovado';
    }
  }
}
