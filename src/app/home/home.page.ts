import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController, ViewWillEnter } from '@ionic/angular';
import { UserDataService, UserProfile } from '../services/user-data.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class HomePage implements OnInit, ViewWillEnter {

  userName: string = '';
  selectedMonth: Date = new Date();
  totalExpenses: number = 0;
  monthlyBudget: number = 10000;
  spentAmount: number = 0;
  remainingAmount: number = 10000;
  budgetUsedPercent: number = 0;
  daysInMonth: number = 0;
  averageDaily: number = 0;

  constructor(private userDataService: UserDataService) { }

  ngOnInit() {
  }

  ionViewWillEnter(): void {
    this.loadData();
    this.calculateBudget();
  }

  loadData() {
    const profile: UserProfile = this.userDataService.getProfile();
    this.userName = profile.name;
    this.monthlyBudget = profile.budget;
    this.updateExpensesForMonth();
  }

  updateExpensesForMonth() {
    this.totalExpenses = this.userDataService.getTotalExpensesForMonth(
      this.selectedMonth.getFullYear(),
      this.selectedMonth.getMonth()
    );
    this.daysInMonth = this.getDaysInMonth(this.selectedMonth.getFullYear(), this.selectedMonth.getMonth());
    this.averageDaily = this.daysInMonth > 0 ? this.totalExpenses / this.daysInMonth : 0;
    this.calculateBudget();
  }

  getDaysInMonth(year: number, month: number): number {
    return new Date(year, month + 1, 0).getDate();
  }

  onMonthChange() {
    this.updateExpensesForMonth();
  }

  calculateBudget() {
    this.spentAmount = this.totalExpenses;
    this.remainingAmount = this.monthlyBudget - this.spentAmount;
    this.budgetUsedPercent = this.monthlyBudget > 0 ? this.spentAmount / this.monthlyBudget : 0;
  }

  get budgetIndicatorColor(): string {
    const percent = this.budgetUsedPercent * 100;
    if (percent <= 40) return 'success';
    if (percent <= 80) return 'warning';
    return 'danger';
  }

  isMonthModalOpen: boolean = false;
  tempSelectedMonth: string = '';

  openMonthModal() {
    this.isMonthModalOpen = true;
    this.tempSelectedMonth = this.selectedMonth.toISOString();
  }

  closeMonthModal() {
    this.isMonthModalOpen = false;
  }

  confirmMonthSelection() {
    if (this.tempSelectedMonth) {
      this.selectedMonth = new Date(this.tempSelectedMonth);
      this.onMonthChange();
    }
    this.closeMonthModal();
  }

  onMonthSelected(event: any) {
    this.tempSelectedMonth = event.detail.value;
  }

}
