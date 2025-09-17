import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { UserDataService } from './services/user-data.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LoginPage implements OnInit {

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

  async login() {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!this.email || !this.password) {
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

    if (this.userDataService.login(this.email, this.password)) {
      const toast = await this.toastController.create({
        message: 'Login successful',
        duration: 2000,
        color: 'success',
        position: 'bottom'
      });
      await toast.present();
      this.router.navigate(['/tabs/home']);
    } else {
      const toast = await this.toastController.create({
        message: 'Invalid email or password',
        duration: 2000,
        color: 'danger',
        position: 'bottom'
      });
      await toast.present();
    }
  }

  goToSignup() {
    this.router.navigate(['/signup']);
  }
}
