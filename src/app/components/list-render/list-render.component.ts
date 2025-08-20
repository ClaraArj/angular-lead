import { Component, OnInit } from '@angular/core';
import { Animal } from 'src/app/animal';
import { ListService } from 'src/app/services/list.service';


@Component({
  selector: 'app-list-render',
  templateUrl: './list-render.component.html',
  styleUrls: ['./list-render.component.css']
})
export class ListRenderComponent implements OnInit {
  animals: Animal[] = [
    {name: "Turca", type: "Dog", age: 5},
    {name: "Tom", type: "Cat", age: 8},
    {name: "Frida", type: "Dog", age: 2},
    {name: "Bob", type: 'Horse', age: 1},
  ];

  constructor(private listService : ListService) { }

  ngOnInit(): void {
  }

  animalDetails = ''; 

  showAge(animal: Animal) {
    
    this.animalDetails = `O pet ${animal.name} tem ${animal.age} anos`;
  }

  removeAnimal (animal : Animal) {
    console.log('Removendo o animal');
    this.animals = this.listService.remove(this.animals, animal);
  }
}