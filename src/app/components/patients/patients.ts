import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Patient {
  id: number;
  patientId: string;
  name: string;
  age: number;
  gender: string;
  mobile: string;
  bloodGroup: string;
  department: string;
  doctor: string;
  status: string;
  lastVisit: string;
}

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './patients.html',
  styleUrl: './patients.scss'
})
export class Patients {

  searchText = '';
  selectedGender = 'ALL';
  selectedStatus = 'ALL';

  showAddPatient = false;

  patients: Patient[] = [
    {
      id: 1,
      patientId: 'PT-1001',
      name: 'Rahul Kumar',
      age: 34,
      gender: 'Male',
      mobile: '9876543210',
      bloodGroup: 'B+',
      department: 'Cardiology',
      doctor: 'Dr. Amit Sharma',
      status: 'Active',
      lastVisit: '10 Aug 2026'
    },
    {
      id: 2,
      patientId: 'PT-1002',
      name: 'Priya Singh',
      age: 28,
      gender: 'Female',
      mobile: '9123456780',
      bloodGroup: 'O+',
      department: 'Gynecology',
      doctor: 'Dr. Neha Verma',
      status: 'Active',
      lastVisit: '09 Aug 2026'
    },
    {
      id: 3,
      patientId: 'PT-1003',
      name: 'Amit Gupta',
      age: 45,
      gender: 'Male',
      mobile: '9988776655',
      bloodGroup: 'A+',
      department: 'Orthopedics',
      doctor: 'Dr. Rajesh Singh',
      status: 'Discharged',
      lastVisit: '08 Aug 2026'
    },
    {
      id: 4,
      patientId: 'PT-1004',
      name: 'Pooja Yadav',
      age: 31,
      gender: 'Female',
      mobile: '9876123456',
      bloodGroup: 'AB+',
      department: 'General Medicine',
      doctor: 'Dr. Sandeep Kumar',
      status: 'Active',
      lastVisit: '08 Aug 2026'
    },
    {
      id: 5,
      patientId: 'PT-1005',
      name: 'Vivek Mishra',
      age: 52,
      gender: 'Male',
      mobile: '9012345678',
      bloodGroup: 'O-',
      department: 'Emergency',
      doctor: 'Dr. Ankit Verma',
      status: 'Critical',
      lastVisit: '10 Aug 2026'
    }
  ];

  newPatient = {
    name: '',
    age: null as number | null,
    gender: '',
    mobile: '',
    bloodGroup: '',
    department: '',
    doctor: ''
  };

  // =========================
  // FILTERED PATIENTS
  // =========================

  get filteredPatients(): Patient[] {
    const search = this.searchText
      .toLowerCase()
      .trim();

    return this.patients.filter(patient => {

      const matchesSearch =
        !search ||
        patient.name.toLowerCase().includes(search) ||
        patient.patientId.toLowerCase().includes(search) ||
        patient.mobile.includes(search) ||
        patient.department.toLowerCase().includes(search);

      const matchesGender =
        this.selectedGender === 'ALL' ||
        patient.gender === this.selectedGender;

      const matchesStatus =
        this.selectedStatus === 'ALL' ||
        patient.status === this.selectedStatus;

      return (
        matchesSearch &&
        matchesGender &&
        matchesStatus
      );
    });
  }

  // =========================
  // DASHBOARD COUNTS
  // =========================

  get activePatientsCount(): number {
    return this.patients.filter(
      patient => patient.status === 'Active'
    ).length;
  }

  get criticalPatientsCount(): number {
    return this.patients.filter(
      patient => patient.status === 'Critical'
    ).length;
  }

  get dischargedPatientsCount(): number {
    return this.patients.filter(
      patient => patient.status === 'Discharged'
    ).length;
  }

  // =========================
  // ADD PATIENT MODAL
  // =========================

  openAddPatient(): void {
    this.showAddPatient = true;
  }

  closeAddPatient(): void {
    this.showAddPatient = false;
    this.resetForm();
  }

  // =========================
  // ADD PATIENT
  // =========================

  addPatient(): void {

    const name = this.newPatient.name.trim();
    const mobile = this.newPatient.mobile.trim();

    if (
      !name ||
      !this.newPatient.age ||
      !this.newPatient.gender ||
      !mobile
    ) {
      alert('Please fill all required patient details.');
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      alert('Please enter a valid 10 digit mobile number.');
      return;
    }

    const nextNumber =
      this.getNextPatientNumber();

    const patient: Patient = {
      id: Date.now(),

      patientId: `PT-${nextNumber}`,

      name: name,

      age: this.newPatient.age,

      gender: this.newPatient.gender,

      mobile: mobile,

      bloodGroup:
        this.newPatient.bloodGroup || '-',

      department:
        this.newPatient.department || '-',

      doctor:
        this.newPatient.doctor || '-',

      status: 'Active',

      lastVisit: '18 Aug 2026'
    };

    this.patients.unshift(patient);

    alert('Patient added successfully!');

    this.closeAddPatient();
  }

  // =========================
  // GENERATE PATIENT ID
  // =========================

  private getNextPatientNumber(): number {

    if (this.patients.length === 0) {
      return 1001;
    }

    const numbers = this.patients
      .map(patient => {
        const match =
          patient.patientId.match(/PT-(\d+)/);

        return match
          ? Number(match[1])
          : 1000;
      });

    return Math.max(...numbers) + 1;
  }

  // =========================
  // VIEW PATIENT
  // =========================

  viewPatient(patient: Patient): void {

    alert(
      `Patient Details\n\n` +
      `Name: ${patient.name}\n` +
      `Patient ID: ${patient.patientId}\n` +
      `Age: ${patient.age}\n` +
      `Gender: ${patient.gender}\n` +
      `Mobile: ${patient.mobile}\n` +
      `Blood Group: ${patient.bloodGroup}\n` +
      `Department: ${patient.department}\n` +
      `Doctor: ${patient.doctor}\n` +
      `Status: ${patient.status}\n` +
      `Last Visit: ${patient.lastVisit}`
    );
  }

  // =========================
  // EDIT PATIENT
  // =========================

  editPatient(patient: Patient): void {
    alert(`Edit patient: ${patient.name}`);
  }

  // =========================
  // DELETE PATIENT
  // =========================

  deletePatient(patient: Patient): void {

    const confirmDelete = confirm(
      `Are you sure you want to delete ${patient.name}?`
    );

    if (!confirmDelete) {
      return;
    }

    this.patients = this.patients.filter(
      p => p.id !== patient.id
    );

    alert('Patient deleted successfully.');
  }

  // =========================
  // RESET FORM
  // =========================

  resetForm(): void {

    this.newPatient = {
      name: '',
      age: null,
      gender: '',
      mobile: '',
      bloodGroup: '',
      department: '',
      doctor: ''
    };
  }
}