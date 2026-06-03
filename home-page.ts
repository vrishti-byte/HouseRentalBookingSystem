import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../Component/navbar/navbar';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-home-page',
  imports: [NavbarComponent,CommonModule,FormsModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
export class HomePageComponent {
constructor(private router: Router) {} // inject Router only if needed
showChat: boolean = false;
toggleChat() {
    this.showChat = !this.showChat;
  }
}
