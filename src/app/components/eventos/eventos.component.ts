import { Component, OnInit } from '@angular/core';
//OnInit serve para "avisar" o angular que o componente implementara a logica de inicializacao nesse metodo
@Component({
  selector: 'app-eventos',
  templateUrl: './eventos.component.html',
  styleUrls: ['./eventos.component.css']
})
export class EventosComponent implements OnInit {
  show:boolean = false; // condicional
  constructor() { }

  //ngOnInit => serve para realizar tarefas de inicializacao
  ngOnInit(): void {
  }

  showMessage(): void {
    //this.show = true; 
    this.show =! this.show; // ele faz a acao de inverter o this.show = true
  }
}
