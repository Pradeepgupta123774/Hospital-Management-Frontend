import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  Router,
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import { AuthService } from './services/auth';

interface NavItem {
  name: string;
  icon: string;
  route: string;
  roles: string[];
}

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],

  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  readonly authService = inject(AuthService);
  private router = inject(Router);

  sidebarOpen = true;

  allSidebarItems: NavItem[] = [

    {
      name: 'Dashboard',
      icon: '📊',
      route: '/dashboard',
      roles: [
        'OWNER',
        'ADMIN',
        'DOCTOR',
        'RECEPTIONIST',
        'NURSE',
        'PHARMACIST',
        'LAB_TECHNICIAN',
        'ACCOUNTANT'
      ]
    },

    {
      name: 'Appointments',
      icon: '📅',
      route: '/appointments',
      roles: [
        'OWNER',
        'ADMIN',
        'DOCTOR',
        'RECEPTIONIST'
      ]
    },

    {
      name: 'Patients',
      icon: '👥',
      route: '/patients',
      roles: [
        'OWNER',
        'ADMIN',
        'DOCTOR',
        'RECEPTIONIST',
        'NURSE'
      ]
    },

    {
      name: 'Doctors',
      icon: '👨‍⚕️',
      route: '/doctors',
      roles: [
        'OWNER',
        'ADMIN',
        'HR'
      ]
    },

    {
      name: 'Beds Management',
      icon: '🛏️',
      route: '/beds',
      roles: [
        'OWNER',
        'ADMIN',
        'NURSE',
        'RECEPTIONIST'
      ]
    },

    {
      name: 'Pharmacy',
      icon: '💊',
      route: '/pharmacy',
      roles: [
        'OWNER',
        'ADMIN',
        'PHARMACIST'
      ]
    },

    {
      name: 'Laboratory',
      icon: '🧪',
      route: '/laboratory',
      roles: [
        'OWNER',
        'ADMIN',
        'LAB_TECHNICIAN'
      ]
    },

    {
      name: 'Billing & Accounts',
      icon: '🧾',
      route: '/billing',
      roles: [
        'OWNER',
        'ADMIN',
        'ACCOUNTANT'
      ]
    },

    {
      name: 'Departments',
      icon: '🏢',
      route: '/departments',
      roles: [
        'OWNER',
        'ADMIN'
      ]
    },

    {
      name: 'Reports & Analytics',
      icon: '📈',
      route: '/reports',
      roles: [
        'OWNER',
        'ADMIN',
        'REPORT_MANAGER'
      ]
    }
  ];

  ngOnInit(): void {}

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  get filteredSidebarItems(): NavItem[] {

    const role = this.authService.userRole();

    if (!role) {
      return [];
    }

    const normalizedRole = role
      .toString()
      .replace('ROLE_', '')
      .toUpperCase()
      .trim();

    return this.allSidebarItems.filter(item =>
      item.roles.includes(normalizedRole)
    );
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  logout(): void {
    this.authService.logout();

    this.router.navigateByUrl('/login');
  }
}