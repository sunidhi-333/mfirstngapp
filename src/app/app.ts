import { NgFor } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,NgFor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mfirstngapp');

  firstName='sunidhi';
  lastName='bhardwaj';
  age=22;
  gender='female';
  email='sunidhibhardwaj2gmail.com'
  hobbies=['coding','sleeping','basketball','traveling']

  // greetUser(){
  //   return 'Hello'+ this.firstName;
  // }
  greetUser(){
    alert('welcome to my space');
  }

  addHobby(hobby:string){
    this.hobbies.push(hobby);
  }
}
