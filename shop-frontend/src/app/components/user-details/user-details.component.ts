import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { UserService } from '../../services/user.service';
import { UserResponse } from '../../models/user-response';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css']
})
export class UserDetailsComponent implements OnInit {

  userId!: number;
  user: UserResponse | null = null;

  loading = false;
  errorMessage = '';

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
        this.user = response;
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

  editUser(): void {
    this.router.navigate(['/users', this.userId, 'edit']);
  }

  backToUsers(): void {
    this.router.navigate(['/users']);
  }
}
