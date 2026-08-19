import {
  Component,
  inject
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import {
  AuthService
} from '../../services/auth';


/* =====================================================
   ROLE PERMISSION
===================================================== */

interface RolePermission {

  name: string;

}


/* =====================================================
   REGISTER COMPONENT
===================================================== */

@Component({

  selector: 'app-register',

  standalone: true,

  imports: [
    FormsModule,
    RouterLink
  ],

  templateUrl: './register.html',

  styleUrl: './register.scss'

})
export class Register {


  /* =====================================================
     SERVICES
  ===================================================== */

  private readonly authService =
    inject(AuthService);

  private readonly router =
    inject(Router);


  /* =====================================================
     UI STATE
  ===================================================== */

  loading = false;

  errorMessage = '';

  successMessage = '';


  /* =====================================================
     USER DATA
  ===================================================== */

  user = {

    hospitalName: '',

    hospitalCode: '',

    fullName: '',

    email: '',

    mobile: '',

    role: '',

    department: '',

    password: '',

    confirmPassword: '',

    termsAccepted: false

  };


  /* =====================================================
     ROLE PERMISSIONS
  ===================================================== */

  readonly rolePermissions:
    Record<string, RolePermission[]> = {


    /* ===================================================
       OWNER
    =================================================== */

    OWNER: [

      { name: 'Dashboard' },

      { name: 'Appointments' },

      { name: 'Patients' },

      { name: 'Doctors' },

      { name: 'Departments' },

      { name: 'Beds' },

      { name: 'Pharmacy' },

      { name: 'Laboratory' },

      { name: 'Billing' },

      { name: 'Reports' },

      { name: 'Staff' },

      { name: 'Settings' }

    ],


    /* ===================================================
       DOCTOR
    =================================================== */

    DOCTOR: [

      { name: 'Dashboard' },

      { name: 'Appointments' },

      { name: 'Patients' },

      { name: 'Departments' },

      { name: 'Reports' }

    ],


    /* ===================================================
       RECEPTIONIST
    =================================================== */

    RECEPTIONIST: [

      { name: 'Dashboard' },

      { name: 'Appointments' },

      { name: 'Patients' },

      { name: 'Doctors' },

      { name: 'Departments' }

    ],


    /* ===================================================
       PHARMACIST
    =================================================== */

    PHARMACIST: [

      { name: 'Dashboard' },

      { name: 'Patients' },

      { name: 'Pharmacy' }

    ],


    /* ===================================================
       ACCOUNTANT
    =================================================== */

    ACCOUNTANT: [

      { name: 'Dashboard' },

      { name: 'Patients' },

      { name: 'Billing' },

      { name: 'Reports' }

    ]

  };


  /* =====================================================
     ROLE CHANGE
  ===================================================== */

  onRoleChange(): void {

    this.errorMessage = '';

    console.log(
      'Selected Role:',
      this.user.role
    );

    console.log(
      'Permissions:',
      this.getPermissions()
    );

  }


  /* =====================================================
     GET PERMISSIONS
  ===================================================== */

  getPermissions(): RolePermission[] {

    return this.rolePermissions[
      this.user.role
    ] || [];

  }


  /* =====================================================
     ROLE DISPLAY NAME
  ===================================================== */

  getRoleDisplayName(): string {

    const roleNames:
      Record<string, string> = {

        OWNER:
          'Hospital Owner',

        DOCTOR:
          'Doctor',

        RECEPTIONIST:
          'Receptionist',

        PHARMACIST:
          'Pharmacist',

        ACCOUNTANT:
          'Accountant'

      };

    return roleNames[
      this.user.role
    ] || 'Hospital';

  }


  /* =====================================================
     REGISTER
  ===================================================== */

  register(): void {


    /* ===================================================
       CLEAR MESSAGES
    =================================================== */

    this.errorMessage = '';

    this.successMessage = '';


    /* ===================================================
       PREVENT DUPLICATE SUBMISSION
    =================================================== */

    if (this.loading) {

      return;

    }


    /* ===================================================
       HOSPITAL NAME
    =================================================== */

    if (
      !this.user.hospitalName.trim()
    ) {

      this.errorMessage =
        'Please enter hospital name.';

      return;

    }


    /* ===================================================
       HOSPITAL CODE
    =================================================== */

    if (
      !this.user.hospitalCode.trim()
    ) {

      this.errorMessage =
        'Please enter hospital code.';

      return;

    }


    /* ===================================================
       FULL NAME
    =================================================== */

    if (
      !this.user.fullName.trim()
    ) {

      this.errorMessage =
        'Please enter full name.';

      return;

    }


    /* ===================================================
       EMAIL
    =================================================== */

    if (
      !this.user.email.trim()
    ) {

      this.errorMessage =
        'Please enter email address.';

      return;

    }


    if (
      !this.isValidEmail(
        this.user.email.trim()
      )
    ) {

      this.errorMessage =
        'Please enter a valid email address.';

      return;

    }


    /* ===================================================
       MOBILE
    =================================================== */

    if (
      !this.user.mobile.trim()
    ) {

      this.errorMessage =
        'Please enter mobile number.';

      return;

    }


    if (
      !/^[0-9]{10}$/.test(
        this.user.mobile.trim()
      )
    ) {

      this.errorMessage =
        'Please enter a valid 10 digit mobile number.';

      return;

    }


    /* ===================================================
       ROLE
    =================================================== */

    if (
      !this.user.role.trim()
    ) {

      this.errorMessage =
        'Please select hospital role.';

      return;

    }


    /* ===================================================
       DEPARTMENT
    =================================================== */

    /*
     * Department ko optional rakha gaya hai.
     * Owner/Accountant jaise roles ke liye
     * department compulsory nahi hai.
     */

    /* ===================================================
       PASSWORD
    =================================================== */

    if (!this.user.password) {

      this.errorMessage =
        'Please enter password.';

      return;

    }


    if (
      this.user.password.length < 6
    ) {

      this.errorMessage =
        'Password must contain at least 6 characters.';

      return;

    }


    /* ===================================================
       CONFIRM PASSWORD
    =================================================== */

    if (
      !this.user.confirmPassword
    ) {

      this.errorMessage =
        'Please confirm your password.';

      return;

    }


    /* ===================================================
       PASSWORD MATCH
    =================================================== */

    if (
      this.user.password !==
      this.user.confirmPassword
    ) {

      this.errorMessage =
        'Password and Confirm Password do not match.';

      return;

    }


    /* ===================================================
       TERMS
    =================================================== */

    if (
      !this.user.termsAccepted
    ) {

      this.errorMessage =
        'Please accept the Terms and Conditions.';

      return;

    }


    /* ===================================================
       START LOADING
    =================================================== */

    this.loading = true;


    /* ===================================================
       API REQUEST
    =================================================== */

    this.authService
      .register(this.user)
      .subscribe({

        /* ===============================================
           SUCCESS
        =============================================== */

        next: (response) => {

          console.log(
            'Registration successful:',
            response
          );

          this.loading = false;

          this.successMessage =
            'Registration successful. Redirecting to login...';


          /*
           * Login page par redirect
           */

          setTimeout(() => {

            this.router.navigate([
              '/login'
            ]);

          }, 800);

        },


        /* ===============================================
           ERROR
        =============================================== */

        error: (error) => {

          console.error(
            'Registration failed:',
            error
          );

          this.loading = false;


          /* =============================================
             BACKEND NOT AVAILABLE
          ============================================= */

          if (
            error?.status === 0
          ) {

            this.errorMessage =
              'Backend server is not running. Please start Spring Boot server.';

            return;

          }


          /* =============================================
             BAD REQUEST
          ============================================= */

          if (
            error?.status === 400
          ) {

            this.errorMessage =
              error?.error?.message ||
              'Invalid registration details.';

            return;

          }


          /* =============================================
             UNAUTHORIZED
          ============================================= */

          if (
            error?.status === 401
          ) {

            this.errorMessage =
              'Registration is not authorized by the server.';

            return;

          }


          /* =============================================
             FORBIDDEN
          ============================================= */

          if (
            error?.status === 403
          ) {

            this.errorMessage =
              'Registration access is forbidden.';

            return;

          }


          /* =============================================
             CONFLICT
          ============================================= */

          if (
            error?.status === 409
          ) {

            this.errorMessage =
              error?.error?.message ||
              'Email, mobile or hospital code already exists.';

            return;

          }


          /* =============================================
             SERVER ERROR
          ============================================= */

          if (
            error?.status >= 500
          ) {

            this.errorMessage =
              'Server error occurred. Please try again later.';

            return;

          }


          /* =============================================
             DEFAULT
          ============================================= */

          this.errorMessage =
            error?.error?.message ||
            'Registration failed. Please try again.';

        }

      });

  }


  /* =====================================================
     EMAIL VALIDATION
  ===================================================== */

  private isValidEmail(
    email: string
  ): boolean {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      .test(email);

  }


  /* =====================================================
     RESET FORM
  ===================================================== */

  resetForm(): void {

    this.user = {

      hospitalName: '',

      hospitalCode: '',

      fullName: '',

      email: '',

      mobile: '',

      role: '',

      department: '',

      password: '',

      confirmPassword: '',

      termsAccepted: false

    };

    this.errorMessage = '';

    this.successMessage = '';

    this.loading = false;

  }

}