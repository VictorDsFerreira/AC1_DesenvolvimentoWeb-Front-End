import { Component } from '@angular/core';

@Component({
  selector: 'app-imc',
  standalone: false,
  templateUrl: './imc.html',
  styleUrl: './imc.css'
})
export class Imc {

  peso: number | null = null;
  altura: number | null = null;

  imc: number | null = null;
  classificacao: string = '';
  classificacaoClasse: string = '';

  constructor() { }

  calcularIMC(): void {
    if (this.peso === null || this.altura === null || this.peso <= 0 || this.altura <= 0) {
      alert('Por favor, insira valores válidos para peso e altura.');
      return;
    }

    const valorImc = this.peso / (this.altura * this.altura);
    this.imc = valorImc;

    if (valorImc < 18.5) {
      this.classificacao = 'Abaixo do peso';
      this.classificacaoClasse = 'abaixo';
    } else if (valorImc >= 18.5 && valorImc <= 24.9) {
      this.classificacao = 'Peso normal';
      this.classificacaoClasse = 'normal';
    } else if (valorImc >= 25 && valorImc <= 29.9) {
      this.classificacao = 'Sobrepeso';
      this.classificacaoClasse = 'sobrepeso';
    } else if (valorImc >= 30 && valorImc <= 34.9) {
      this.classificacao = 'Obesidade grau I';
      this.classificacaoClasse = 'obesidade-i';
    } else if (valorImc >= 35 && valorImc <= 39.9) {
      this.classificacao = 'Obesidade grau II';
      this.classificacaoClasse = 'obesidade-ii';
    } else {
      this.classificacao = 'Obesidade grau III';
      this.classificacaoClasse = 'obesidade-iii';
    }
  }
}
