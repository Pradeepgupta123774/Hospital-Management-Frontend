import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Doctor {
  id: number;
  doctorId: string;
  name: string;
  specialization: string;
  department: string;
  qualification: string;
  experience: number;
  mobile: string;
  email: string;
  status: string;
  patientsToday: number;
  joiningDate: string;
}

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './doctors.html',
  styleUrl: './doctors.scss'
})
export class Doctors {

  searchText = '';

  selectedDepartment = 'ALL';

  selectedStatus = 'ALL';

  showAddDoctor = false;


  // =====================================================
  // DOCTORS
  // =====================================================

  doctors: Doctor[] = [

    {
      id: 1,
      doctorId: 'DR-1001',
      name: 'Dr. Amit Sharma',
      specialization: 'Cardiologist',
      department: 'Cardiology',
      qualification: 'MD, DM Cardiology',
      experience: 12,
      mobile: '9876543210',
      email: 'amit.sharma@careplus.com',
      status: 'Available',
      patientsToday: 18,
      joiningDate: '12 Jan 2021'
    },

    {
      id: 2,
      doctorId: 'DR-1002',
      name: 'Dr. Neha Verma',
      specialization: 'Gynecologist',
      department: 'Gynecology',
      qualification: 'MBBS, MS',
      experience: 9,
      mobile: '9123456780',
      email: 'neha.verma@careplus.com',
      status: 'Available',
      patientsToday: 14,
      joiningDate: '18 Mar 2022'
    },

    {
      id: 3,
      doctorId: 'DR-1003',
      name: 'Dr. Rajesh Singh',
      specialization: 'Orthopedic Surgeon',
      department: 'Orthopedics',
      qualification: 'MBBS, MS Orthopedics',
      experience: 15,
      mobile: '9988776655',
      email: 'rajesh.singh@careplus.com',
      status: 'Busy',
      patientsToday: 21,
      joiningDate: '05 Jun 2019'
    },

    {
      id: 4,
      doctorId: 'DR-1004',
      name: 'Dr. Sandeep Kumar',
      specialization: 'General Physician',
      department: 'General Medicine',
      qualification: 'MBBS, MD',
      experience: 8,
      mobile: '9876123456',
      email: 'sandeep.kumar@careplus.com',
      status: 'Available',
      patientsToday: 16,
      joiningDate: '20 Aug 2022'
    },

    {
      id: 5,
      doctorId: 'DR-1005',
      name: 'Dr. Ankit Verma',
      specialization: 'Emergency Physician',
      department: 'Emergency',
      qualification: 'MBBS, MD Emergency',
      experience: 10,
      mobile: '9012345678',
      email: 'ankit.verma@careplus.com',
      status: 'On Leave',
      patientsToday: 0,
      joiningDate: '11 Feb 2020'
    },

    {
      id: 6,
      doctorId: 'DR-1006',
      name: 'Dr. Priya Gupta',
      specialization: 'Pediatrician',
      department: 'Pediatrics',
      qualification: 'MBBS, MD Pediatrics',
      experience: 7,
      mobile: '9090909090',
      email: 'priya.gupta@careplus.com',
      status: 'Available',
      patientsToday: 12,
      joiningDate: '14 Apr 2023'
    }

  ];


  // =====================================================
  // NEW DOCTOR
  // =====================================================

  newDoctor = {

    name: '',

    specialization: '',

    department: '',

    qualification: '',

    experience: null as number | null,

    mobile: '',

    email: ''

  };


  // =====================================================
  // FILTERED DOCTORS
  // =====================================================

  get filteredDoctors(): Doctor[] {

    return this.doctors.filter(doctor => {

      const search =
        this.searchText
          .toLowerCase()
          .trim();


      const matchesSearch =

        !search ||

        doctor.name
          .toLowerCase()
          .includes(search) ||

        doctor.doctorId
          .toLowerCase()
          .includes(search) ||

        doctor.specialization
          .toLowerCase()
          .includes(search) ||

        doctor.department
          .toLowerCase()
          .includes(search);


      const matchesDepartment =

        this.selectedDepartment === 'ALL' ||

        doctor.department ===
        this.selectedDepartment;


      const matchesStatus =

        this.selectedStatus === 'ALL' ||

        doctor.status ===
        this.selectedStatus;


      return (

        matchesSearch &&

        matchesDepartment &&

        matchesStatus

      );

    });

  }


  // =====================================================
  // ADD DOCTOR
  // =====================================================

  openAddDoctor(): void {

    this.showAddDoctor = true;

  }


  closeAddDoctor(): void {

    this.showAddDoctor = false;

    this.resetForm();

  }


  addDoctor(): void {

    if (

      !this.newDoctor.name.trim() ||

      !this.newDoctor.specialization.trim() ||

      !this.newDoctor.department ||

      !this.newDoctor.mobile ||

      !this.newDoctor.email

    ) {

      alert(
        'Please fill all required doctor details.'
      );

      return;

    }


    if (
      !/^[0-9]{10}$/.test(
        this.newDoctor.mobile
      )
    ) {

      alert(
        'Please enter a valid 10 digit mobile number.'
      );

      return;

    }


    const nextNumber =
      1001 + this.doctors.length;


    const doctor: Doctor = {

      id: Date.now(),

      doctorId:
        `DR-${nextNumber}`,

      name:
        this.newDoctor.name,

      specialization:
        this.newDoctor.specialization,

      department:
        this.newDoctor.department,

      qualification:
        this.newDoctor.qualification || '-',

      experience:
        this.newDoctor.experience || 0,

      mobile:
        this.newDoctor.mobile,

      email:
        this.newDoctor.email,

      status:
        'Available',

      patientsToday:
        0,

      joiningDate:
        '10 Aug 2026'

    };


    this.doctors.unshift(doctor);


    alert(
      'Doctor added successfully!'
    );


    this.closeAddDoctor();

  }


  // =====================================================
  // VIEW
  // =====================================================

  viewDoctor(doctor: Doctor): void {

    alert(

      `Doctor: ${doctor.name}\n` +

      `Doctor ID: ${doctor.doctorId}\n` +

      `Specialization: ${doctor.specialization}\n` +

      `Department: ${doctor.department}\n` +

      `Experience: ${doctor.experience} years\n` +

      `Mobile: ${doctor.mobile}\n` +

      `Email: ${doctor.email}`

    );

  }


  // =====================================================
  // EDIT
  // =====================================================

  editDoctor(doctor: Doctor): void {

    alert(
      `Edit doctor: ${doctor.name}`
    );

  }


  // =====================================================
  // DELETE
  // =====================================================

  deleteDoctor(doctor: Doctor): void {

    const confirmDelete =
      confirm(
        `Are you sure you want to delete ${doctor.name}?`
      );


    if (!confirmDelete) {

      return;

    }


    this.doctors =
      this.doctors.filter(
        d => d.id !== doctor.id
      );

  }


  // =====================================================
  // RESET
  // =====================================================

  resetForm(): void {

    this.newDoctor = {

      name: '',

      specialization: '',

      department: '',

      qualification: '',

      experience: null,

      mobile: '',

      email: ''

    };

  }

}