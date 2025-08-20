import { Component, OnInit } from '@angular/core';
import { Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-item-outp',
  templateUrl: './item-outp.component.html',
  styleUrls: ['./item-outp.component.css']
})
export class ItemOutpComponent implements OnInit {
  //output pai <= filho | newItemEvent => nome de output | 
  // EventEmitter<string> => tipo de output|new EventEmitter<string>() =>Diz ao Angular para criar um novo emissor de eventos e que os dados que ele emite são do tipo string.| 
  @Output() newItemEvent = new EventEmitter<string>();
  constructor() { }

  //addNewItem() => função usa o @Output() ara gerar um evento com o valor que o usuário digita no 
  // .@Output()newItemEvent<input>
  addNewItem(value:string) {
    this.newItemEvent.emit(value);
  }


  ngOnInit(): void {
  }

}
