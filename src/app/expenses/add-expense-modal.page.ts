import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { UserDataService, Expense } from '../services/user-data.service';

@Component({
  selector: 'app-add-expense-modal',
  templateUrl: './add-expense-modal.page.html',
  styleUrls: ['./add-expense-modal.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AddExpenseModalPage implements OnInit {

  @Input() expense?: Expense;

  newExpense: Expense = {
    amount: 0,
    category: '',
    date: new Date(),
    notes: ''
  };

  isEditing: boolean = false;

  constructor(private modalController: ModalController, private userDataService: UserDataService) { }

  ngOnInit() {
    if (this.expense) {
      this.isEditing = true;
      this.newExpense = { ...this.expense };
    }
  }

  dismiss() {
    this.modalController.dismiss();
  }

  submitExpense() {
    if (!this.newExpense.amount || !this.newExpense.category || !this.newExpense.date) {
      alert('Please fill in all required fields.');
      return;
    }
    if (this.isEditing && this.expense) {
      this.userDataService.updateExpense(this.expense, {
        category: this.newExpense.category,
        amount: this.newExpense.amount,
        date: new Date(this.newExpense.date),
        notes: this.newExpense.notes
      });
      this.modalController.dismiss(this.newExpense);
    } else {
      this.userDataService.addExpense({
        category: this.newExpense.category,
        amount: this.newExpense.amount,
        date: new Date(this.newExpense.date),
        notes: this.newExpense.notes
      });
      this.modalController.dismiss(this.newExpense);
    }
  }

}
