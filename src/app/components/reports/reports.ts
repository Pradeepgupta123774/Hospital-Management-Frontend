import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Report {
  id: number;
  reportId: string;
  title: string;
  type: string;
  department: string;
  generatedBy: string;
  date: string;
  records: number;
  status: 'Ready' | 'Processing' | 'Failed';
}

@Component({
  selector: 'app-reports',
  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './reports.html',
  styleUrl: './reports.scss'
})
export class Reports {

  // =====================================================
  // SEARCH / FILTER
  // =====================================================

  searchText = '';

  selectedType = 'ALL';

  selectedStatus:
    | 'ALL'
    | 'Ready'
    | 'Processing'
    | 'Failed' = 'ALL';


  // =====================================================
  // REPORT DATA
  // =====================================================

  reports: Report[] = [

    {
      id: 1,
      reportId: 'REP-1001',
      title: 'Daily Patient Report',
      type: 'Patient',
      department: 'General Medicine',
      generatedBy: 'Admin',
      date: '12 Aug 2026',
      records: 58,
      status: 'Ready'
    },

    {
      id: 2,
      reportId: 'REP-1002',
      title: 'Daily Appointment Report',
      type: 'Appointment',
      department: 'All Departments',
      generatedBy: 'Admin',
      date: '12 Aug 2026',
      records: 42,
      status: 'Ready'
    },

    {
      id: 3,
      reportId: 'REP-1003',
      title: 'Revenue Summary',
      type: 'Financial',
      department: 'Billing',
      generatedBy: 'Finance',
      date: '12 Aug 2026',
      records: 125,
      status: 'Ready'
    },

    {
      id: 4,
      reportId: 'REP-1004',
      title: 'Laboratory Test Report',
      type: 'Laboratory',
      department: 'Laboratory',
      generatedBy: 'Lab Admin',
      date: '12 Aug 2026',
      records: 86,
      status: 'Ready'
    },

    {
      id: 5,
      reportId: 'REP-1005',
      title: 'Pharmacy Sales Report',
      type: 'Pharmacy',
      department: 'Pharmacy',
      generatedBy: 'Pharmacy Admin',
      date: '11 Aug 2026',
      records: 74,
      status: 'Processing'
    },

    {
      id: 6,
      reportId: 'REP-1006',
      title: 'Doctor Performance Report',
      type: 'Doctor',
      department: 'All Departments',
      generatedBy: 'Admin',
      date: '11 Aug 2026',
      records: 32,
      status: 'Ready'
    },

    {
      id: 7,
      reportId: 'REP-1007',
      title: 'Bed Occupancy Report',
      type: 'Bed',
      department: 'All Departments',
      generatedBy: 'Admin',
      date: '12 Aug 2026',
      records: 178,
      status: 'Ready'
    },

    {
      id: 8,
      reportId: 'REP-1008',
      title: 'Department Performance',
      type: 'Department',
      department: 'Cardiology',
      generatedBy: 'Admin',
      date: '10 Aug 2026',
      records: 42,
      status: 'Failed'
    }

  ];


  // =====================================================
  // FILTERED REPORTS
  // =====================================================

  get filteredReports(): Report[] {

    const search =
      this.searchText
        .toLowerCase()
        .trim();


    return this.reports.filter(
      report => {

        const matchesSearch =
          !search ||

          report.reportId
            .toLowerCase()
            .includes(search) ||

          report.title
            .toLowerCase()
            .includes(search) ||

          report.type
            .toLowerCase()
            .includes(search) ||

          report.department
            .toLowerCase()
            .includes(search);


        const matchesType =
          this.selectedType === 'ALL' ||

          report.type ===
          this.selectedType;


        const matchesStatus =
          this.selectedStatus === 'ALL' ||

          report.status ===
          this.selectedStatus;


        return (
          matchesSearch &&
          matchesType &&
          matchesStatus
        );

      }
    );

  }


  // =====================================================
  // STATISTICS
  // =====================================================

  get totalReports(): number {

    return this.reports.length;

  }


  get readyReports(): number {

    return this.reports.filter(
      report =>
        report.status === 'Ready'
    ).length;

  }


  get processingReports(): number {

    return this.reports.filter(
      report =>
        report.status === 'Processing'
    ).length;

  }


  get failedReports(): number {

    return this.reports.filter(
      report =>
        report.status === 'Failed'
    ).length;

  }


  get totalRecords(): number {

    return this.reports.reduce(
      (total, report) =>
        total + report.records,
      0
    );

  }


  // =====================================================
  // VIEW REPORT
  // =====================================================

  viewReport(
    report: Report
  ): void {

    alert(

      `Report ID: ${report.reportId}\n` +

      `Title: ${report.title}\n` +

      `Type: ${report.type}\n` +

      `Department: ${report.department}\n` +

      `Generated By: ${report.generatedBy}\n` +

      `Date: ${report.date}\n` +

      `Records: ${report.records}\n` +

      `Status: ${report.status}`

    );

  }


  // =====================================================
  // DOWNLOAD REPORT
  // =====================================================

  downloadReport(
    report: Report
  ): void {

    if (report.status !== 'Ready') {

      alert(
        'This report is not ready for download.'
      );

      return;

    }


    alert(
      `${report.title} download started.`
    );

  }


  // =====================================================
  // GENERATE REPORT
  // =====================================================

  generateReport(): void {

    alert(
      'Report generation started successfully.'
    );

  }

}