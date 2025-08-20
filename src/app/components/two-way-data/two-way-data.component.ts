import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-two-way-data',
  templateUrl: './two-way-data.component.html',
  styleUrls: ['./two-way-data.component.css']
})
export class TwoWayDataComponent implements OnInit {
  // Esta é a propriedade que está sincronizada com o campo de input.
  // Se você definir um valor inicial aqui, ele aparecerá no campo de texto quando a página carregar
  name :string = '';
  constructor() { }

  ngOnInit(): void {
  }

}
