import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PhotoComponent } from './photos/photo/photo.component'; // 1. Adicione esta linha

@Component({
  imports: [RouterOutlet, PhotoComponent], // 2. Adicione o PhotoComponent aqui dentro
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = signal('alurapic');
  description = signal('twice');
  url='https://portalpopline.com.br/wp-content/uploads/2025/07/twice-grupo.jpg';
}
