import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-if-render',
  templateUrl: './if-render.component.html',
  styleUrls: ['./if-render.component.css']
})
export class IfRenderComponent implements OnInit {
  canShow: boolean = true; // variavel para mostrar
  name = 'Mat'; //aqui o nome para verficar se o nome é verdadeiro
  constructor() { }

  ngOnInit(): void {
  }

}
