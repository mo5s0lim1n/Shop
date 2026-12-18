import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { UserService } from '../../services/user.service';
import { UserRequest } from '../../models/user-request';

@Component({
  selector: 'app-user-create',
  templateUrl: './user-create.component.html',
  styleUrls: ['./user-create.component.css']
})
export class UserCreateComponent {

  user: UserRequest = {
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  };

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  createUser(): void {
    if (
      !this.user.firstName.trim() ||
      !this.user.lastName.trim() ||
      !this.user.email.trim()
    ) {
      this.errorMessage = 'First name, last name and email are required';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const request: UserRequest = {
      firstName: this.user.firstName.trim(),
      lastName: this.user.lastName.trim(),
      email: this.user.email.trim(),
      phone: this.user.phone?.trim() || ''
    };

    this.userService.createUser(request).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'User created successfully';

        setTimeout(() => {
          this.router.navigate(['/users']);
        }, 1000);
      },
      error: (error) => {
        console.error(error);

        this.errorMessage =
          error.error?.message || 'Failed to create user';

        this.loading = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }
}
