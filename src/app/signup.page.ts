import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { UserDataService, User } from './services/user-data.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class SignupPage implements OnInit {

  name: string = '';
  email: string = '';
  password: string = '';

  constructor(
    private userDataService: UserDataService,
    private toastController: ToastController,
    private router: Router
  ) { }

  ngOnInit() {
    if (this.userDataService.isLoggedIn()) {
      this.router.navigate(['/tabs/home']);
    }
  }

  async signup() {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!this.name || !this.email || !this.password) {
      const toast = await this.toastController.create({
        message: 'Please fill in all fields',
        duration: 2000,
        color: 'danger',
        position: 'bottom'
      });
      await toast.present();
      return;
    }
    if (!emailPattern.test(this.email)) {
      const toast = await this.toastController.create({
        message: 'Please enter a valid email address',
        duration: 2000,
        color: 'danger',
        position: 'bottom'
      });
      await toast.present();
      return;
    }

    const user: User = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    if (this.userDataService.signup(user)) {
      const toast = await this.toastController.create({
        message: 'Account created successfully. Please login.',
        duration: 2000,
        color: 'success',
        position: 'bottom'
      });
      await toast.present();
      this.router.navigate(['/login']);
    } else {
      const toast = await this.toastController.create({
        message: 'Email already exists',
        duration: 2000,
        color: 'danger',
        position: 'bottom'
      });
      await toast.present();
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
