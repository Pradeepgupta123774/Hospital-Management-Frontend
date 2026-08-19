import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import { AuthService } from '../../services/auth';


@Component({

  selector: 'app-login',

  standalone: true,

  imports: [
    FormsModule,
    RouterLink
  ],

  templateUrl: './login.html',

  styleUrl: './login.scss'

})
export class Login {


  // =====================================================
  // SERVICES
  // =====================================================

  private router = inject(Router);

  private authService = inject(AuthService);


  // =====================================================
  // UI STATE
  // =====================================================

  showPassword = false;

  loading = false;

  errorMessage = '';


  // =====================================================
  // LOGIN DATA
  // =====================================================

  loginData = {

    email: '',

    password: '',

    rememberMe: false

  };


  // =====================================================
  // PASSWORD TOGGLE
  // =====================================================

  togglePassword(): void {

    this.showPassword =
      !this.showPassword;

  }


  // =====================================================
  // LOGIN
  // =====================================================

  login(): void {

    console.log(
      '================================'
    );

    console.log(
      'LOGIN BUTTON CLICKED'
    );

    console.log(
      'Email:',
      this.loginData.email
    );

    console.log(
      '================================'
    );


    // ===================================================
    // CLEAR ERROR
    // ===================================================

    this.errorMessage = '';


    // ===================================================
    // PREVENT DUPLICATE REQUEST
    // ===================================================

    if (this.loading) {

      return;

    }


    // ===================================================
    // VALIDATION
    // ===================================================

    const email =
      this.loginData.email.trim();

    const password =
      this.loginData.password;


    if (!email) {

      this.errorMessage =
        'Please enter your email address.';

      return;

    }


    if (!password) {

      this.errorMessage =
        'Please enter your password.';

      return;

    }


    // ===================================================
    // EMAIL VALIDATION
    // ===================================================

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

      this.errorMessage =
        'Please enter a valid email address.';

      return;

    }


    // ===================================================
    // START LOADING
    // ===================================================

    this.loading = true;


    // ===================================================
    // REQUEST DATA
    // ===================================================

    const requestData = {

      email: email,

      password: password

    };


    console.log(
      'Calling Login API...'
    );


    // ===================================================
    // LOGIN API
    // ===================================================

    this.authService
      .login(requestData)
      .subscribe({

        // ===============================================
        // SUCCESS
        // ===============================================

        next: (response: any) => {

          console.log(
            'LOGIN SUCCESS:',
            response
          );


          // -----------------------------------------------
          // SAVE LOGIN / JWT / USER
          // -----------------------------------------------

          this.authService.setLogin(
            response
          );


          this.loading = false;


          console.log(
            'Login saved successfully'
          );


          // -----------------------------------------------
          // DASHBOARD
          // -----------------------------------------------

          this.router.navigateByUrl(
            '/dashboard'
          );

        },


        // ===============================================
        // ERROR
        // ===============================================

        error: (error: any) => {

          console.error(
            'LOGIN ERROR:',
            error
          );


          this.loading = false;


          // -----------------------------------------------
          // BACKEND NOT RUNNING
          // -----------------------------------------------

          if (error?.status === 0) {

            this.errorMessage =
              'Backend server is not running.';

            return;

          }


          // -----------------------------------------------
          // UNAUTHORIZED
          // -----------------------------------------------

          if (error?.status === 401) {

            this.errorMessage =
              'Invalid email or password.';

            return;

          }


          // -----------------------------------------------
          // FORBIDDEN
          // -----------------------------------------------

          if (error?.status === 403) {

            this.errorMessage =
              'Access denied by Spring Security.';

            return;

          }


          // -----------------------------------------------
          // NOT FOUND
          // -----------------------------------------------

          if (error?.status === 404) {

            this.errorMessage =
              'Login API not found.';

            return;

          }


          // -----------------------------------------------
          // OTHER ERROR
          // -----------------------------------------------

          this.errorMessage =
            error?.error?.message ||
            'Login failed. Please try again.';

        }

      });

  }


  // =====================================================
  // RESET LOGIN FORM
  // =====================================================

  resetForm(): void {

    this.loginData = {

      email: '',

      password: '',

      rememberMe: false

    };


    this.errorMessage = '';

    this.loading = false;

  }

}