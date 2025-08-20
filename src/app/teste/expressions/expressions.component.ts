import { Component, OnInit, Input } from '@angular/core'
//import { Output, EventEmitter } from '@angular/core';


@Component({
  selector: 'app-expressions',
  templateUrl: './expressions.component.html',
  styleUrls: ['./expressions.component.css']
})
export class ExpressionsComponent implements OnInit {
  @Input() item ="";
  constructor() { }

  ngOnInit(): void {
  }

}
