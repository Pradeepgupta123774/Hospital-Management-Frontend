import {
  Injectable,
  inject
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  Observable
} from 'rxjs';

export interface AlertNotification {

  id: number | string;

  message: string;

  type: string;

  icon?: string;

  title?: string;

  description?: string;

  time?: string;
}

export interface DashboardData {

  alerts?: AlertNotification[];

  totalPatients?: number;

  totalDoctors?: number;

  totalAppointments?: number;

  totalBeds?: number;

  totalRevenue?: number;

  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private readonly http =
    inject(HttpClient);

  private readonly apiUrl =
    'http://localhost:8080/api/dashboard';

  getDashboard():
    Observable<DashboardData> {

    return this.http.get<DashboardData>(
      this.apiUrl
    );

  }

}