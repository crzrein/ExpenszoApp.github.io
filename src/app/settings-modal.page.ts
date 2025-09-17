import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';

@Component({
  selector: 'app-settings-modal',
  templateUrl: './settings-modal.page.html',
  styleUrls: ['./settings-modal.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class SettingsModalPage implements OnInit {

  darkMode: boolean = false;

  constructor(private modalController: ModalController) { }

  ngOnInit() {
    // Check localStorage for dark mode preference
    const stored = localStorage.getItem('darkMode');
    this.darkMode = stored === 'true';
    this.applyDarkMode();
  }

  dismiss() {
    this.modalController.dismiss();
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    localStorage.setItem('darkMode', this.darkMode.toString());
    this.applyDarkMode();
  }

  private applyDarkMode() {
    if (this.darkMode) {
      document.body.classList.add('ion-palette-dark');
    } else {
      document.body.classList.remove('ion-palette-dark');
    }
  }
}
