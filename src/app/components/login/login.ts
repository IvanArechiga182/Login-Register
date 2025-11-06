import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormControl, ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';
import { Auth } from '../../services/auth/auth';
@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  constructor(private auth: Auth, private router: Router) {}

  logInData = {
    username: '',
    password: '',
  };

  loginForm = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  logIn() {
    const { username, password } = this.loginForm.value;
    if (!username?.trim() || !password?.trim()) {
      alert('Revisa que los datos estén completos.');
      return;
    }

    const existsUser = this.auth.login(username, password);
    if (!existsUser) {
      alert(`No existe ningun usuario registrado ${username}`);
      return;
    }
    this.router.navigate(['/']);
    return;
  }
}
