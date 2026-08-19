import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

interface LoginRequest {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly DEMO_EMAIL =
    'pradeepid033@gmail.com';

  private readonly DEMO_PASSWORD =
    'Gupta965104@';


  // =====================================================
  // LOGIN
  // =====================================================

  login(data: LoginRequest): Observable<any> {

    if (
      data.email === this.DEMO_EMAIL &&
      data.password === this.DEMO_PASSWORD
    ) {

      return of({

        token: 'FRONTEND-DEMO-TOKEN',

        user: {
          id: 1,
          name: 'Pradeep Gupta',
          email: this.DEMO_EMAIL,
          role: 'OWNER'
        }

      });

    }


    return throwError(() => ({

      status: 401,

      error: {
        message: 'Invalid email or password'
      }

    }));

  }


  // =====================================================
  // REGISTER
  // =====================================================

  register(user: any): Observable<any> {

    console.log(
      'Frontend Registration:',
      user
    );

    return of({

      success: true,

      message:
        'Registration successful',

      user: {

        id: Date.now(),

        hospitalName:
          user.hospitalName,

        hospitalCode:
          user.hospitalCode,

        fullName:
          user.fullName,

        email:
          user.email,

        mobile:
          user.mobile,

        role:
          user.role,

        department:
          user.department

      }

    });

  }


  // =====================================================
  // SAVE LOGIN
  // =====================================================

  setLogin(response: any): void {

    localStorage.setItem(
      'careplus_token',
      response.token
    );

    localStorage.setItem(
      'careplus_user',
      JSON.stringify(response.user)
    );

  }


  // =====================================================
  // CHECK LOGIN
  // =====================================================

  isLoggedIn(): boolean {

    return !!localStorage.getItem(
      'careplus_token'
    );

  }


  // =====================================================
  // USER ROLE
  // =====================================================

  userRole(): string | null {

    const userData =
      localStorage.getItem(
        'careplus_user'
      );

    if (!userData) {

      return null;

    }


    try {

      const user =
        JSON.parse(userData);

      return user.role || null;

    } catch {

      return null;

    }

  }


  // =====================================================
  // CURRENT USER
  // =====================================================

  currentUser(): any {

    const userData =
      localStorage.getItem(
        'careplus_user'
      );

    if (!userData) {

      return null;

    }


    try {

      return JSON.parse(userData);

    } catch {

      return null;

    }

  }


  // =====================================================
  // LOGOUT
  // =====================================================

  logout(): void {

    localStorage.removeItem(
      'careplus_token'
    );

    localStorage.removeItem(
      'careplus_user'
    );

  }

}