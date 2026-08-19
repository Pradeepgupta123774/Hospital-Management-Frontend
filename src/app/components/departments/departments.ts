import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Department {
  id: number;
  departmentId: string;
  name: string;
  description: string;
  head: string;
  location: string;
  totalStaff: number;
  totalBeds: number;
  occupiedBeds: number;
  patientsToday: number;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-departments',
  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './departments.html',
  styleUrl: './departments.scss'
})
export class Departments {

  // =====================================================
  // SEARCH / FILTER
  // =====================================================

  searchText = '';

  selectedStatus: 'ALL' | 'Active' | 'Inactive' = 'ALL';

  showAddDepartment = false;


  // =====================================================
  // DEPARTMENT DATA
  // =====================================================

  departments: Department[] = [

    {
      id: 1,
      departmentId: 'DEP-1001',
      name: 'Cardiology',
      description: 'Heart and cardiovascular care',
      head: 'Dr. Amit Sharma',
      location: 'Block A - 2nd Floor',
      totalStaff: 18,
      totalBeds: 30,
      occupiedBeds: 24,
      patientsToday: 42,
      status: 'Active'
    },

    {
      id: 2,
      departmentId: 'DEP-1002',
      name: 'General Medicine',
      description: 'General medical treatment and consultation',
      head: 'Dr. Sandeep Kumar',
      location: 'Block A - 1st Floor',
      totalStaff: 24,
      totalBeds: 40,
      occupiedBeds: 32,
      patientsToday: 58,
      status: 'Active'
    },

    {
      id: 3,
      departmentId: 'DEP-1003',
      name: 'Orthopedics',
      description: 'Bone, joint and muscle treatment',
      head: 'Dr. Rajesh Singh',
      location: 'Block B - 1st Floor',
      totalStaff: 15,
      totalBeds: 25,
      occupiedBeds: 18,
      patientsToday: 31,
      status: 'Active'
    },

    {
      id: 4,
      departmentId: 'DEP-1004',
      name: 'Gynecology',
      description: 'Women health and maternity services',
      head: 'Dr. Neha Verma',
      location: 'Block B - 2nd Floor',
      totalStaff: 20,
      totalBeds: 35,
      occupiedBeds: 27,
      patientsToday: 36,
      status: 'Active'
    },

    {
      id: 5,
      departmentId: 'DEP-1005',
      name: 'Pediatrics',
      description: 'Medical care for children',
      head: 'Dr. Priya Gupta',
      location: 'Block C - 1st Floor',
      totalStaff: 14,
      totalBeds: 20,
      occupiedBeds: 12,
      patientsToday: 28,
      status: 'Active'
    },

    {
      id: 6,
      departmentId: 'DEP-1006',
      name: 'Emergency',
      description: '24x7 emergency medical services',
      head: 'Dr. Ankit Verma',
      location: 'Ground Floor',
      totalStaff: 30,
      totalBeds: 25,
      occupiedBeds: 22,
      patientsToday: 67,
      status: 'Active'
    },

    {
      id: 7,
      departmentId: 'DEP-1007',
      name: 'Neurology',
      description: 'Brain and nervous system care',
      head: 'Dr. Raj Malhotra',
      location: 'Block C - 2nd Floor',
      totalStaff: 12,
      totalBeds: 18,
      occupiedBeds: 10,
      patientsToday: 22,
      status: 'Active'
    },

    {
      id: 8,
      departmentId: 'DEP-1008',
      name: 'ENT',
      description: 'Ear, nose and throat treatment',
      head: 'Dr. Rakesh Gupta',
      location: 'Block C - 3rd Floor',
      totalStaff: 8,
      totalBeds: 10,
      occupiedBeds: 6,
      patientsToday: 18,
      status: 'Inactive'
    }

  ];


  // =====================================================
  // NEW DEPARTMENT
  // =====================================================

  newDepartment = {

    name: '',

    description: '',

    head: '',

    location: '',

    totalStaff: null as number | null,

    totalBeds: null as number | null

  };


  // =====================================================
  // FILTERED DEPARTMENTS
  // =====================================================

  get filteredDepartments(): Department[] {

    return this.departments.filter(
      (department) => {

        const search =
          this.searchText
            .toLowerCase()
            .trim();


        const matchesSearch =
          !search ||

          department.name
            .toLowerCase()
            .includes(search) ||

          department.departmentId
            .toLowerCase()
            .includes(search) ||

          department.head
            .toLowerCase()
            .includes(search);


        const matchesStatus =
          this.selectedStatus === 'ALL' ||

          department.status ===
          this.selectedStatus;


        return (
          matchesSearch &&
          matchesStatus
        );

      }
    );

  }


  // =====================================================
  // OPEN ADD DEPARTMENT
  // =====================================================

  openAddDepartment(): void {

    this.showAddDepartment = true;

  }


  // =====================================================
  // CLOSE ADD DEPARTMENT
  // =====================================================

  closeAddDepartment(): void {

    this.showAddDepartment = false;

    this.resetForm();

  }


  // =====================================================
  // ADD DEPARTMENT
  // =====================================================

  addDepartment(): void {

    if (

      !this.newDepartment.name.trim() ||

      !this.newDepartment.description.trim() ||

      !this.newDepartment.head.trim() ||

      !this.newDepartment.location.trim()

    ) {

      alert(
        'Please fill all required department details.'
      );

      return;

    }


    const nextNumber =
      1001 + this.departments.length;


    const department: Department = {

      id: Date.now(),

      departmentId:
        `DEP-${nextNumber}`,

      name:
        this.newDepartment.name.trim(),

      description:
        this.newDepartment.description.trim(),

      head:
        this.newDepartment.head.trim(),

      location:
        this.newDepartment.location.trim(),

      totalStaff:
        this.newDepartment.totalStaff || 0,

      totalBeds:
        this.newDepartment.totalBeds || 0,

      occupiedBeds:
        0,

      patientsToday:
        0,

      status:
        'Active'

    };


    this.departments.unshift(
      department
    );


    alert(
      'Department added successfully!'
    );


    this.closeAddDepartment();

  }


  // =====================================================
  // VIEW DEPARTMENT
  // =====================================================

  viewDepartment(
    department: Department
  ): void {

    alert(

      `Department: ${department.name}\n` +

      `Department ID: ${department.departmentId}\n` +

      `Description: ${department.description}\n` +

      `Head: ${department.head}\n` +

      `Location: ${department.location}\n` +

      `Staff: ${department.totalStaff}\n` +

      `Beds: ${department.totalBeds}\n` +

      `Occupied Beds: ${department.occupiedBeds}\n` +

      `Today's Patients: ${department.patientsToday}\n` +

      `Status: ${department.status}`

    );

  }


  // =====================================================
  // EDIT
  // =====================================================

  editDepartment(
    department: Department
  ): void {

    alert(
      `Edit department: ${department.name}`
    );

  }


  // =====================================================
  // DELETE
  // =====================================================

  deleteDepartment(
    department: Department
  ): void {

    const confirmDelete =
      confirm(
        `Are you sure you want to delete ${department.name}?`
      );


    if (!confirmDelete) {

      return;

    }


    this.departments =
      this.departments.filter(
        d => d.id !== department.id
      );

  }


  // =====================================================
  // RESET FORM
  // =====================================================

  resetForm(): void {

    this.newDepartment = {

      name: '',

      description: '',

      head: '',

      location: '',

      totalStaff: null,

      totalBeds: null

    };

  }

}