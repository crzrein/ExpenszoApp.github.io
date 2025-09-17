import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController, ViewWillEnter } from '@ionic/angular';
import { Router } from '@angular/router';
import { UserDataService, UserProfile } from '../services/user-data.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ProfilePage implements OnInit, ViewWillEnter {

  name: string = '';
  email: string = '';
  budget: number = 10000;
  totalExpenses: number = 0;
  darkMode: boolean = false;
  profilePicture: string | undefined;

  constructor(
    private userDataService: UserDataService,
    private toastController: ToastController,
    private router: Router
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter(): void {
    this.loadProfile();
    this.loadTotalExpenses();
  }

  loadProfile() {
    const profile: UserProfile = this.userDataService.getProfile();
    this.name = profile.name;
    this.email = profile.email;
    this.budget = profile.budget;
    this.darkMode = profile.darkMode;
    this.profilePicture = profile.profilePicture;
    this.applyDarkMode();
  }

  applyDarkMode() {
    if (this.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  onDarkModeChange() {
    this.applyDarkMode();
  }

  loadTotalExpenses() {
    const now = new Date();
    this.totalExpenses = this.userDataService.getTotalExpensesForMonth(now.getFullYear(), now.getMonth());
  }

  async saveProfile() {
    const profile: UserProfile = {
      name: this.name,
      email: this.email,
      budget: this.budget,
      darkMode: this.darkMode,
      profilePicture: this.profilePicture
    };
    this.userDataService.saveProfile(profile);
    console.log('Profile saved:', profile);
    const toast = await this.toastController.create({
      message: 'Profile saved successfully',
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();
  }

  async logout() {
    this.userDataService.logout();
    const toast = await this.toastController.create({
      message: 'Logged out successfully',
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();
    this.router.navigate(['/login']);
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.profilePicture = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  removeProfilePicture() {
    this.profilePicture = undefined;
  }

}
