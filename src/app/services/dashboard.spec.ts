import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DashboardStats {
  totalAppointments: number;
  totalPatients: number;
  totalDoctors: number;
  occupiedBeds: number;
  todayRevenue: number;

  appointmentChange: number;
  patientChange: number;
  doctorChange: number;
  bedChange: number;
  revenueChange: number;
}

export interface Appointment {
  id: number;
  time: string;
  patient: string;
  doctor: string;
  department: string;
  status: string;
}

export interface DepartmentData {
  name: string;
  percentage: number;
  color: string;
}

export interface RecentPatient {
  id: number;
  name: string;
  pid: string;
  date: string;
  avatar?: string;
}

export interface AlertNotification {
  id: number;
  icon: string;
  title: string;
  description: string;
  time: string;
  type: string;
}

export interface ChartData {
  labels: string[];
  appointments: number[];
  revenue: number[];
}

export interface DashboardData {
  stats: DashboardStats;
  appointments: Appointment[];
  departments: DepartmentData[];
  recentPatients: RecentPatient[];
  alerts: AlertNotification[];
  chart: ChartData;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8080/api/dashboard';

  getDashboard(): Observable<DashboardData> {
    return this.http.get<DashboardData>(this.apiUrl);
  }
}