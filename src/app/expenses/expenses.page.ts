import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController, ViewWillEnter } from '@ionic/angular';
import { UserDataService, Expense } from '../services/user-data.service';
import { AddExpenseModalPage } from './add-expense-modal.page';

@Component({
  selector: 'app-expenses',
  templateUrl: './expenses.page.html',
  styleUrls: ['./expenses.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ExpensesPage implements OnInit, ViewWillEnter {

  expenses: Expense[] = [];

  filteredExpenses: Expense[] = [];

  searchTerm: string = '';



  constructor(private userDataService: UserDataService, private modalController: ModalController) { }

  ngOnInit() {
  }

  ionViewWillEnter(): void {
    this.loadExpenses();
  }

  loadExpenses() {
    this.expenses = this.userDataService.getExpenses();
    this.filteredExpenses = this.expenses;
  }

  getCategoryIcon(category: string): string {
    const icons: { [key: string]: string } = {
      'Food': 'restaurant-outline',
      'Transport': 'car-outline',
      'Entertainment': 'game-controller-outline',
      'Shopping': 'bag-outline',
      'Bills': 'receipt-outline',
      'Other': 'ellipsis-horizontal-outline',
      'Others': 'ellipsis-horizontal-outline'
    };
    return icons[category] || 'ellipsis-horizontal-outline';
  }

  filterExpenses() {
    const term = this.searchTerm.toLowerCase();
    this.filteredExpenses = this.expenses.filter(expense =>
      expense.category.toLowerCase().includes(term) ||
      (expense.notes && expense.notes.toLowerCase().includes(term)) ||
      expense.date.toString().toLowerCase().includes(term)
    );
  }

  editExpense(expense: Expense) {
    this.openEditExpenseModal(expense);
  }

  async openEditExpenseModal(expense: Expense) {
    const modal = await this.modalController.create({
      component: AddExpenseModalPage,
      componentProps: {
        expense: expense
      }
    });

    modal.onDidDismiss().then((result) => {
      if (result.data) {
        this.loadExpenses();
        this.filterExpenses();
      }
    });

    return await modal.present();
  }

  deleteExpense(expense: Expense) {
    if (confirm(`Are you sure you want to delete ${expense.category} - ₱${expense.amount}?`)) {
      this.userDataService.deleteExpense(expense);
      this.loadExpenses();
      this.filterExpenses();
    }
  }

  async openAddExpenseModal() {
    const modal = await this.modalController.create({
      component: AddExpenseModalPage,
      componentProps: {}
    });

    modal.onDidDismiss().then((result) => {
      if (result.data) {
        this.loadExpenses();
        this.filterExpenses();
      }
    });

    return await modal.present();
  }

}
