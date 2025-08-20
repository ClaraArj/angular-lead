// Input: Um decorador para permitir que uma propriedade receba dados de um componente pai.

import { Component, OnInit,Input } from '@angular/core';

@Component({
  selector: 'app-parent-data',
  templateUrl: './parent-data.component.html',
  styleUrls: ['./parent-data.component.css']
})
export class ParentDataComponent implements OnInit {
    // O decorador '@Input()' marca a propriedade 'name' como uma "propriedade de entrada".
  // Isso significa que seu valor pode ser passado por um componente pai.
  // A propriedade 'name' é do tipo 'string' e é inicializada com um valor vazio "".
  @Input() name: string = "";

   // Outra propriedade de entrada chamada 'userData'.
  // Ela espera receber um objeto com uma estrutura específica: {email: string, role: string}.
  // O '!' (Non-null assertion operator) informa ao TypeScript que temos certeza de que
  // o Angular irá inicializar esta propriedade, então não é necessário atribuir um valor inicial aqui.
  @Input() userData!: {email:string; role: string};
  
  constructor() { }

  ngOnInit(): void {
  }

}
