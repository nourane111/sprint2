import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../model/user.model';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styles: ``
})
export class LoginComponent {
  user = new User();
  err = 0;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLoggedin() {
    this.authService.login(this.user).subscribe({
      next: (data) => {
        const jwToken = data.headers.get('Authorization');

        if (!jwToken) {
          this.err = 1;
          return;
        }

        this.authService.saveToken(jwToken);
        this.router.navigate(['/']);
      },
      error: () => {
        this.err = 1;
      }
    });
  }
}
