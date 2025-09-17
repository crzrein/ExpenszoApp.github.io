import { Injectable } from '@angular/core';

export interface User {
  name: string;
  email: string;
  password: string;
}

export interface UserProfile {
  name: string;
  email: string;
  budget: number;
  darkMode: boolean;
  profilePicture?: string;
}

export interface Expense {
  category: string;
  amount: number;
  date: Date;
  notes?: string;
  userEmail?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserDataService {

  private usersKey = 'users';
  private currentUserKey = 'currentUserEmail';

  private users: User[] = [];
  private currentUserEmail: string | null = null;
  private expenses: Expense[] = [];

  constructor() {
    this.loadUsers();
    this.loadCurrentUser();
    this.loadExpenses();
  }

  private expensesKey(): string {
    return this.currentUserEmail ? `userExpenses_${this.currentUserEmail}` : 'userExpenses_guest';
  }

  // User management
  loadUsers() {
    const usersData = localStorage.getItem(this.usersKey);
    if (usersData) {
      this.users = JSON.parse(usersData);
    }
  }

  saveUsers() {
    localStorage.setItem(this.usersKey, JSON.stringify(this.users));
  }

  signup(user: User): boolean {
    if (this.users.find(u => u.email === user.email)) {
      return false; // user already exists
    }
    this.users.push(user);
    this.saveUsers();
    return true;
  }

  login(email: string, password: string): boolean {
    const user = this.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.currentUserEmail = email;
      localStorage.setItem(this.currentUserKey, email);
      this.loadExpenses(); // Load expenses for the new user
      return true;
    }
    return false;
  }

  logout() {
    this.currentUserEmail = null;
    localStorage.removeItem(this.currentUserKey);
    this.expenses = []; // Clear expenses on logout
  }

  loadCurrentUser() {
    this.currentUserEmail = localStorage.getItem(this.currentUserKey);
  }

  isLoggedIn(): boolean {
    return this.currentUserEmail !== null;
  }

  getCurrentUser(): User | null {
    if (!this.currentUserEmail) return null;
    return this.users.find(u => u.email === this.currentUserEmail) || null;
  }

  // Profile methods
  getProfile(): UserProfile {
    const user = this.getCurrentUser();
    if (!user) {
      return {
        name: '',
        email: '',
        budget: 10000,
        darkMode: false
      };
    }
    const profileData = localStorage.getItem(this.profileKey(user.email));
    if (profileData) {
      return JSON.parse(profileData);
    }
    return {
      name: user.name,
      email: user.email,
      budget: 10000,
      darkMode: false
    };
  }

  saveProfile(profile: UserProfile) {
    if (!profile.email) return;
    localStorage.setItem(this.profileKey(profile.email), JSON.stringify(profile));
  }

  private profileKey(email: string): string {
    return `userProfile_${email}`;
  }

  // Expenses methods
  loadExpenses() {
    const expensesData = localStorage.getItem(this.expensesKey());
    if (expensesData) {
      this.expenses = JSON.parse(expensesData);
      // Convert date strings back to Date objects
      this.expenses = this.expenses.map(exp => ({
        ...exp,
        date: new Date(exp.date)
      }));
    } else {
      this.expenses = [];
    }
  }

  saveExpenses() {
    localStorage.setItem(this.expensesKey(), JSON.stringify(this.expenses));
  }

  getExpenses(): Expense[] {
    return this.expenses;
  }

  addExpense(expense: Expense) {
    if (!this.currentUserEmail) return;
    expense.userEmail = this.currentUserEmail;
    this.expenses.push(expense);
    this.saveExpenses();
  }

  deleteExpense(expense: Expense) {
    const index = this.expenses.indexOf(expense);
    if (index > -1) {
      this.expenses.splice(index, 1);
      this.saveExpenses();
    }
  }

  updateExpense(oldExpense: Expense, updatedExpense: Expense) {
    const index = this.expenses.indexOf(oldExpense);
    if (index > -1) {
      this.expenses[index] = updatedExpense;
      this.saveExpenses();
    }
  }

  getTotalExpenses(): number {
    return this.expenses.reduce((total, exp) => total + exp.amount, 0);
  }

  getTotalExpensesForMonth(year: number, month: number): number {
    return this.expenses
      .filter(exp => exp.date.getFullYear() === year && exp.date.getMonth() === month)
      .reduce((total, exp) => total + exp.amount, 0);
  }
}
