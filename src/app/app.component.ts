import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  userName = "Joaquim"; 
  currentItem = 'television';// Compartilhar dados de pai p/ filho

  userData = {
    email:'joaquim@email.com',
    role: "admin"
  }
  title = 'formproject';

  
}
