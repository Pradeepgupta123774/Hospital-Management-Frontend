import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Appointment {
  id: number;
  time: string;
  date: string;
  patient: string;
  patientId: string;
  doctor: string;
  department: string;
  type: string;
  status: string;
  phone: string;
}

@Component({
  selector: 'app-appointments',
  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './appointments.html',
  styleUrl: './appointments.scss'
})
export class Appointments {

  // =====================================================
  // SEARCH
  // =====================================================

  searchText = '';

  selectedStatus = 'All';

  selectedDepartment = 'All';

  selectedDate = '';


  // =====================================================
  // MODAL
  // =====================================================

  showModal = false;


  // =====================================================
  // NEW APPOINTMENT
  // =====================================================

  newAppointment = {
    patient: '',
    patientId: '',
    doctor: '',
    department: '',
    date: '',
    time: '',
    type: 'Consultation',
    phone: ''
  };


  // =====================================================
  // APPOINTMENT DATA
  // =====================================================

  appointments: Appointment[] = [

    {
      id: 1,
      time: '09:30 AM',
      date: '08 May 2025',
      patient: 'Amit Kumar',
      patientId: 'PT00125',
      doctor: 'Dr. Rajesh Sharma',
      department: 'Cardiology',
      type: 'Consultation',
      status: 'Confirmed',
      phone: '9876543210'
    },

    {
      id: 2,
      time: '10:30 AM',
      date: '08 May 2025',
      patient: 'Neha Singh',
      patientId: 'PT00124',
      doctor: 'Dr. Priya Verma',
      department: 'Gynecology',
      type: 'Follow-up',
      status: 'Confirmed',
      phone: '9876543211'
    },

    {
      id: 3,
      time: '11:30 AM',
      date: '08 May 2025',
      patient: 'Rahul Yadav',
      patientId: 'PT00123',
      doctor: 'Dr. Anil Patel',
      department: 'Orthopedics',
      type: 'Consultation',
      status: 'Pending',
      phone: '9876543212'
    },

    {
      id: 4,
      time: '12:30 PM',
      date: '08 May 2025',
      patient: 'Sunita Devi',
      patientId: 'PT00122',
      doctor: 'Dr. Neha Gupta',
      department: 'General Medicine',
      type: 'Consultation',
      status: 'Confirmed',
      phone: '9876543213'
    },

    {
      id: 5,
      time: '02:00 PM',
      date: '08 May 2025',
      patient: 'Rohan Verma',
      patientId: 'PT00121',
      doctor: 'Dr. Sandeep Kumar',
      department: 'Pediatrics',
      type: 'New Visit',
      status: 'Pending',
      phone: '9876543214'
    },

    {
      id: 6,
      time: '03:00 PM',
      date: '08 May 2025',
      patient: 'Pooja Sharma',
      patientId: 'PT00120',
      doctor: 'Dr. Rajesh Sharma',
      department: 'Cardiology',
      type: 'Follow-up',
      status: 'Completed',
      phone: '9876543215'
    },

    {
      id: 7,
      time: '04:30 PM',
      date: '08 May 2025',
      patient: 'Vikas Singh',
      patientId: 'PT00119',
      doctor: 'Dr. Anil Patel',
      department: 'Orthopedics',
      type: 'Consultation',
      status: 'Cancelled',
      phone: '9876543216'
    }

  ];


  // =====================================================
  // FILTERED APPOINTMENTS
  // =====================================================

  get filteredAppointments(): Appointment[] {

    return this.appointments.filter((appointment) => {

      const search =
        this.searchText
          .toLowerCase()
          .trim();

      const matchesSearch =
        !search ||
        appointment.patient
          .toLowerCase()
          .includes(search) ||

        appointment.patientId
          .toLowerCase()
          .includes(search) ||

        appointment.doctor
          .toLowerCase()
          .includes(search) ||

        appointment.department
          .toLowerCase()
          .includes(search);


      const matchesStatus =
        this.selectedStatus === 'All' ||
        appointment.status === this.selectedStatus;


      const matchesDepartment =
        this.selectedDepartment === 'All' ||
        appointment.department === this.selectedDepartment;


      const matchesDate =
        !this.selectedDate ||
        appointment.date === this.selectedDate;


      return (
        matchesSearch &&
        matchesStatus &&
        matchesDepartment &&
        matchesDate
      );

    });

  }


  // =====================================================
  // OPEN MODAL
  // =====================================================

  openAddAppointment(): void {

    this.showModal = true;

  }


  // =====================================================
  // CLOSE MODAL
  // =====================================================

  closeModal(): void {

    this.showModal = false;

  }


  // =====================================================
  // ADD APPOINTMENT
  // =====================================================

  addAppointment(): void {

    if (
      !this.newAppointment.patient ||
      !this.newAppointment.doctor ||
      !this.newAppointment.department ||
      !this.newAppointment.date ||
      !this.newAppointment.time
    ) {

      alert('Please fill all required fields.');

      return;

    }


    const appointment: Appointment = {

      id: this.appointments.length + 1,

      time: this.newAppointment.time,

      date: this.newAppointment.date,

      patient: this.newAppointment.patient,

      patientId:
        this.newAppointment.patientId ||
        'PT00' + (this.appointments.length + 126),

      doctor: this.newAppointment.doctor,

      department:
        this.newAppointment.department,

      type:
        this.newAppointment.type,

      status: 'Pending',

      phone:
        this.newAppointment.phone

    };


    this.appointments.unshift(
      appointment
    );


    this.closeModal();

    this.resetForm();

  }


  // =====================================================
  // RESET FORM
  // =====================================================

  resetForm(): void {

    this.newAppointment = {

      patient: '',

      patientId: '',

      doctor: '',

      department: '',

      date: '',

      time: '',

      type: 'Consultation',

      phone: ''

    };

  }


  // =====================================================
  // STATUS CLASS
  // =====================================================

  getStatusClass(status: string): string {

    return status
      .toLowerCase()
      .replace(' ', '-');

  }


  // =====================================================
  // VIEW APPOINTMENT
  // =====================================================

  viewAppointment(
    appointment: Appointment
  ): void {

    alert(
      `Appointment Details\n\n` +
      `Patient: ${appointment.patient}\n` +
      `Doctor: ${appointment.doctor}\n` +
      `Department: ${appointment.department}\n` +
      `Date: ${appointment.date}\n` +
      `Time: ${appointment.time}\n` +
      `Status: ${appointment.status}`
    );

  }


  // =====================================================
  // EDIT
  // =====================================================

  editAppointment(
    appointment: Appointment
  ): void {

    alert(
      `Edit appointment for ${appointment.patient}`
    );

  }


  // =====================================================
  // CANCEL
  // =====================================================

  cancelAppointment(
    appointment: Appointment
  ): void {

    if (
      confirm(
        `Cancel appointment for ${appointment.patient}?`
      )
    ) {

      appointment.status = 'Cancelled';

    }

  }


  // =====================================================
  // CLEAR FILTER
  // =====================================================

  clearFilters(): void {

    this.searchText = '';

    this.selectedStatus = 'All';

    this.selectedDepartment = 'All';

    this.selectedDate = '';

  }

}