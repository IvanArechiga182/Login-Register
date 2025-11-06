import { Injectable, signal } from '@angular/core';
import { User } from '../../../interfaces/user';
@Injectable({
  providedIn: 'root',
})
export class Auth {
  isLoggedIn = signal(false);
  username = signal<string | null>(null);

  login(username: string, password: string) {
    const storedUserData = localStorage.getItem('registeredUsers');
    const users: User[] = storedUserData ? JSON.parse(storedUserData) : [];
    const exists = users.find((u) => u.username === username && u.password === password);
    if (!exists) {
      return false;
    }
    this.isLoggedIn.set(true);
    this.username.set(username);
    localStorage.setItem('loggedUser', JSON.stringify(exists));
    return true;
  }

  createUser(username: string, email: string, password: string) {
    const newUser: User = {
      username,
      email,
      password,
    };

    const stored = localStorage.getItem('registeredUsers');
    let registeredUsers: User[] = stored ? JSON.parse(stored) : [];

    if (!username.trim() || !email.trim() || !password.trim()) return false;

    registeredUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    localStorage.setItem('loggedUser', JSON.stringify(newUser));
    this.isLoggedIn.set(true);
    this.username.set(newUser.username);
    return true;
  }

  logout() {
    this.isLoggedIn.set(false);
    this.username.set(null);
    localStorage.removeItem('loggedUser');
  }
}
