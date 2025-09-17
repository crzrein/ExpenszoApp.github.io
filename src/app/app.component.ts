import { Component } from '@angular/core';
import { MenuController, ModalController } from '@ionic/angular';
import { SettingsModalPage } from './settings-modal.page';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(private menu: MenuController, private modalController: ModalController) {}

  openMenu() {
    this.menu.open('first');
  }

  async openSettingsModal() {
    const modal = await this.modalController.create({
      component: SettingsModalPage
    });
    await modal.present();
  }
}
