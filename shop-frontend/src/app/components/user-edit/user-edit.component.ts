import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { UserService } from '../../services/user.service';
import { UserRequest } from '../../models/user-request';

@Component({
  selector: 'app-user-edit',
  templateUrl: './user-edit.component.html',
  styleUrls: ['./user-edit.component.css']
})
export class UserEditComponent implements OnInit {

  userId!: number;
  userLoaded = false;

  user: UserRequest = {
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  };

  loading = false;
  saving = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id || id <= 0) {
      this.errorMessage = 'Invalid user ID';
      return;
    }

    this.userId = id;
    this.loadUser();
  }

  loadUser(): void {
    this.loading = true;

    this.userService.getUserById(this.userId).subscribe({
      next: (response) => {
        this.user = {
          firstName: response.firstName,
          lastName: response.lastName,
          email: response.email,
          phone: response.phone || ''
        };

        this.userLoaded = true;
        this.loading = false;
      },
      error: (error) => {
        console.error(error);

        this.errorMessage =
          error.error?.message || 'Failed to load user';

        this.loading = false;
      }
    });
  }

  updateUser(): void {
    if (
      !this.user.firstName.trim() ||
      !this.user.lastName.trim() ||
      !this.user.email.trim()
    ) {
      this.errorMessage = 'First name, last name and email are required';
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    const request: UserRequest = {
      firstName: this.user.firstName.trim(),
      lastName: this.user.lastName.trim(),
      email: this.user.email.trim(),
      phone: this.user.phone?.trim() || ''
    };

    this.userService.updateUser(this.userId, request).subscribe({
      next: () => {
        this.saving = false;
        this.successMessage = 'User updated successfully';

        setTimeout(() => {
          this.router.navigate(['/users', this.userId]);
        }, 1000);
      },
      error: (error) => {
        console.error(error);

        this.errorMessage =
          error.error?.message || 'Failed to update user';

        this.saving = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/users', this.userId]);
  }
}
