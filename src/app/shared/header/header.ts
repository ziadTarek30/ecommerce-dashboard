import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class AdminHeaderComponent {
  viewStore() {
    window.open('index.html', '_blank');
  }

  logout() {
    if (confirm('Are you sure you want to logout?')) {
      sessionStorage.removeItem('adminLoggedIn');
      // Navigate to admin-auth
      window.location.href = 'admin-auth.html';
    }
  }
}
