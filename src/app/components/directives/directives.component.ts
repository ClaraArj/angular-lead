import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-directives',
  templateUrl: './directives.component.html',
  styleUrls: ['./directives.component.css']
})
export class DirectivesComponent implements OnInit {
  size = 40;
  font = 'Arial';
  color = 'blue';

  underline = 'underline-title'; // aqui ele ta fazendo interpolacao com o css e html

  classes = ['pink-title','small-title'];// aqui ele ta fazendo interpolacao com o css e html

  constructor() { }

  ngOnInit(): void {
  }

}
