import { Component } from '@angular/core';

@Component({
  selector: 'app-apolice',
  standalone: false,
  templateUrl: './apolice.html',
  styleUrl: './apolice.css'
})
export class Apolice {
  nome: string = '';
  sexo: string = '';
  idade: number | null = null;
  valorAutomovel: number | null = null;

  valorApolice: number | null = null;

  constructor() { }

  calcularApolice(): void {
    if (!this.nome || !this.sexo || this.idade === null || this.valorAutomovel === null) {
      alert('Por favor, preencha todos os campos do formulário.');
      return;
    }

    let taxa = 0;

    if (this.sexo === 'masculino') {
      if (this.idade <= 25) {
        taxa = 0.15; 
      } else {
        taxa = 0.10;
      }
    } else if (this.sexo === 'feminino') {
      taxa = 0.08;
    }

    this.valorApolice = this.valorAutomovel * taxa;
  }
}
