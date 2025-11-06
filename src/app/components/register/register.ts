import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormControl, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { Auth } from '../../services/auth/auth';
@Component({
  selector: 'app-register',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  constructor(private router: Router, private auth: Auth) {}

  isLoggedIn = false;
  userData = {
    username: '',
    email: '',
    password: '',
  };

  registerForm = new FormGroup({
    username: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl(''),
  });

  setNewUser() {
    const { username, email, password } = this.registerForm.value;
    if (!username || !email || !password) return;

    const userCreated = this.auth.createUser(username, email, password);
    if (!userCreated) {
      alert('No se ha podido crear el usuario');
      return;
    }

    this.router.navigate(['/']);
  }
}
