import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import {
  DashboardService,
  DashboardData,
  AlertNotification
} from '../../services/dashboard';

interface DashboardAlert {

  id: number | string;

  type:
    | 'warning'
    | 'danger'
    | 'success'
    | 'info';

  title?: string;

  message: string;

  description?: string;

  time?: string;

  icon?: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,

  templateUrl: './dashboard.html',

  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  private readonly dashboardService =
    inject(DashboardService);

  // IMPORTANT
  // Dashboard UI immediately show hoga
  loading = false;

  errorMessage = '';

  dashboardData: DashboardData = {

    totalPatients: 0,

    totalDoctors: 0,

    totalAppointments: 0,

    totalBeds: 0,

    totalRevenue: 0,

    alerts: []

  };

  alerts: DashboardAlert[] = [];


  // =====================================================
  // INIT
  // =====================================================

  ngOnInit(): void {

    // Page ko API ke response ka wait nahi karna
    this.loading = false;

    // API ko background me call karo
    this.loadDashboard();

  }


  // =====================================================
  // LOAD DASHBOARD API
  // =====================================================

  loadDashboard(): void {

    this.dashboardService
      .getDashboard()
      .subscribe({

        next: (data: DashboardData) => {

          console.log(
            'Dashboard API Data:',
            data
          );

          // Backend data mil gaya
          this.dashboardData = {

            ...this.dashboardData,

            ...data

          };


          // Alerts
          this.alerts =
            (data.alerts ?? []).map(
              (alert: AlertNotification) => ({

                id: alert.id,

                type:
                  this.normalizeAlertType(
                    alert.type
                  ),

                title:
                  alert.title,

                message:
                  alert.message,

                description:
                  alert.description,

                time:
                  alert.time,

                icon:
                  alert.icon

              })
            );

        },


        error: (error) => {

          console.error(
            'Dashboard API Error:',
            error
          );

          /*
           * IMPORTANT:
           *
           * API fail hone par dashboard
           * blank nahi hoga.
           *
           * UI already visible rahega.
           */

          this.errorMessage =
            'Dashboard data could not be loaded.';

        }

      });

  }


  // =====================================================
  // NORMALIZE ALERT TYPE
  // =====================================================

  private normalizeAlertType(
    type: string | undefined
  ):
    | 'warning'
    | 'danger'
    | 'success'
    | 'info' {

    const value =
      (type ?? 'info')
        .toLowerCase()
        .trim();

    if (
      value === 'warning' ||
      value === 'danger' ||
      value === 'success' ||
      value === 'info'
    ) {

      return value;

    }

    return 'info';

  }


  // =====================================================
  // RETRY
  // =====================================================

  retry(): void {

    this.errorMessage = '';

    this.loadDashboard();

  }


  // =====================================================
  // CLEAR ALERTS
  // =====================================================

  clearAlerts(): void {

    this.alerts = [];

  }


  // =====================================================
  // REMOVE ALERT
  // =====================================================

  removeAlert(
    id: number | string
  ): void {

    this.alerts =
      this.alerts.filter(
        alert =>
          alert.id !== id
      );

  }

}