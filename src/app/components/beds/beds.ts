import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Bed {
  id: number;
  bedNumber: string;
  ward: string;
  floor: string;
  roomNumber: string;
  bedType: 'General' | 'ICU' | 'Private' | 'Emergency';
  patientName: string;
  patientId: string;
  admissionDate: string;
  status: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance';
}

@Component({
  selector: 'app-beds',
  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './beds.html',
  styleUrl: './beds.scss'
})
export class Beds {

  // =====================================================
  // SEARCH / FILTER
  // =====================================================

  searchText = '';

  selectedStatus:
    | 'ALL'
    | 'Available'
    | 'Occupied'
    | 'Reserved'
    | 'Maintenance' = 'ALL';

  selectedType:
    | 'ALL'
    | 'General'
    | 'ICU'
    | 'Private'
    | 'Emergency' = 'ALL';


  // =====================================================
  // ADD BED
  // =====================================================

  showAddBed = false;


  // =====================================================
  // BED DATA
  // =====================================================

  beds: Bed[] = [

    {
      id: 1,
      bedNumber: 'BED-101',
      ward: 'General Ward',
      floor: '1st Floor',
      roomNumber: '101',
      bedType: 'General',
      patientName: 'Rahul Kumar',
      patientId: 'PID-1001',
      admissionDate: '11 Aug 2026',
      status: 'Occupied'
    },

    {
      id: 2,
      bedNumber: 'BED-102',
      ward: 'General Ward',
      floor: '1st Floor',
      roomNumber: '101',
      bedType: 'General',
      patientName: '',
      patientId: '',
      admissionDate: '',
      status: 'Available'
    },

    {
      id: 3,
      bedNumber: 'BED-103',
      ward: 'General Ward',
      floor: '1st Floor',
      roomNumber: '102',
      bedType: 'General',
      patientName: 'Amit Singh',
      patientId: 'PID-1002',
      admissionDate: '10 Aug 2026',
      status: 'Occupied'
    },

    {
      id: 4,
      bedNumber: 'BED-104',
      ward: 'General Ward',
      floor: '1st Floor',
      roomNumber: '102',
      bedType: 'General',
      patientName: '',
      patientId: '',
      admissionDate: '',
      status: 'Reserved'
    },

    {
      id: 5,
      bedNumber: 'BED-201',
      ward: 'ICU',
      floor: '2nd Floor',
      roomNumber: '201',
      bedType: 'ICU',
      patientName: 'Suresh Verma',
      patientId: 'PID-1003',
      admissionDate: '09 Aug 2026',
      status: 'Occupied'
    },

    {
      id: 6,
      bedNumber: 'BED-202',
      ward: 'ICU',
      floor: '2nd Floor',
      roomNumber: '201',
      bedType: 'ICU',
      patientName: '',
      patientId: '',
      admissionDate: '',
      status: 'Available'
    },

    {
      id: 7,
      bedNumber: 'BED-203',
      ward: 'ICU',
      floor: '2nd Floor',
      roomNumber: '202',
      bedType: 'ICU',
      patientName: 'Vikas Gupta',
      patientId: 'PID-1004',
      admissionDate: '08 Aug 2026',
      status: 'Occupied'
    },

    {
      id: 8,
      bedNumber: 'BED-204',
      ward: 'ICU',
      floor: '2nd Floor',
      roomNumber: '202',
      bedType: 'ICU',
      patientName: '',
      patientId: '',
      admissionDate: '',
      status: 'Maintenance'
    },

    {
      id: 9,
      bedNumber: 'BED-301',
      ward: 'Private Ward',
      floor: '3rd Floor',
      roomNumber: '301',
      bedType: 'Private',
      patientName: 'Neha Sharma',
      patientId: 'PID-1005',
      admissionDate: '11 Aug 2026',
      status: 'Occupied'
    },

    {
      id: 10,
      bedNumber: 'BED-302',
      ward: 'Private Ward',
      floor: '3rd Floor',
      roomNumber: '302',
      bedType: 'Private',
      patientName: '',
      patientId: '',
      admissionDate: '',
      status: 'Available'
    },

    {
      id: 11,
      bedNumber: 'BED-401',
      ward: 'Emergency',
      floor: 'Ground Floor',
      roomNumber: 'E01',
      bedType: 'Emergency',
      patientName: 'Ravi Mishra',
      patientId: 'PID-1006',
      admissionDate: '11 Aug 2026',
      status: 'Occupied'
    },

    {
      id: 12,
      bedNumber: 'BED-402',
      ward: 'Emergency',
      floor: 'Ground Floor',
      roomNumber: 'E02',
      bedType: 'Emergency',
      patientName: '',
      patientId: '',
      admissionDate: '',
      status: 'Available'
    }

  ];


  // =====================================================
  // NEW BED
  // =====================================================

  newBed = {

    bedNumber: '',

    ward: '',

    floor: '',

    roomNumber: '',

    bedType:
      'General' as
        | 'General'
        | 'ICU'
        | 'Private'
        | 'Emergency'

  };


  // =====================================================
  // FILTERED BEDS
  // =====================================================

  get filteredBeds(): Bed[] {

    const search =
      this.searchText
        .toLowerCase()
        .trim();


    return this.beds.filter(
      (bed) => {

        const matchesSearch =
          !search ||

          bed.bedNumber
            .toLowerCase()
            .includes(search) ||

          bed.ward
            .toLowerCase()
            .includes(search) ||

          bed.roomNumber
            .toLowerCase()
            .includes(search) ||

          bed.patientName
            .toLowerCase()
            .includes(search) ||

          bed.patientId
            .toLowerCase()
            .includes(search);


        const matchesStatus =
          this.selectedStatus === 'ALL' ||
          bed.status === this.selectedStatus;


        const matchesType =
          this.selectedType === 'ALL' ||
          bed.bedType === this.selectedType;


        return (
          matchesSearch &&
          matchesStatus &&
          matchesType
        );

      }
    );

  }


  // =====================================================
  // STATISTICS
  // =====================================================

  get totalBeds(): number {

    return this.beds.length;

  }


  get occupiedBeds(): number {

    return this.beds.filter(
      bed => bed.status === 'Occupied'
    ).length;

  }


  get availableBeds(): number {

    return this.beds.filter(
      bed => bed.status === 'Available'
    ).length;

  }


  get reservedBeds(): number {

    return this.beds.filter(
      bed => bed.status === 'Reserved'
    ).length;

  }


  get maintenanceBeds(): number {

    return this.beds.filter(
      bed => bed.status === 'Maintenance'
    ).length;

  }


  // =====================================================
  // OPEN ADD BED
  // =====================================================

  openAddBed(): void {

    this.showAddBed = true;

  }


  // =====================================================
  // CLOSE ADD BED
  // =====================================================

  closeAddBed(): void {

    this.showAddBed = false;

    this.resetForm();

  }


  // =====================================================
  // ADD BED
  // =====================================================

  addBed(): void {

    if (

      !this.newBed.bedNumber.trim() ||

      !this.newBed.ward.trim() ||

      !this.newBed.floor.trim() ||

      !this.newBed.roomNumber.trim()

    ) {

      alert(
        'Please fill all required bed details.'
      );

      return;

    }


    const bed: Bed = {

      id: Date.now(),

      bedNumber:
        this.newBed.bedNumber.trim(),

      ward:
        this.newBed.ward.trim(),

      floor:
        this.newBed.floor.trim(),

      roomNumber:
        this.newBed.roomNumber.trim(),

      bedType:
        this.newBed.bedType,

      patientName: '',

      patientId: '',

      admissionDate: '',

      status: 'Available'

    };


    this.beds.unshift(bed);


    alert(
      'Bed added successfully!'
    );


    this.closeAddBed();

  }


  // =====================================================
  // VIEW BED
  // =====================================================

  viewBed(
    bed: Bed
  ): void {

    const patient =
      bed.patientName
        ? bed.patientName
        : 'No patient assigned';


    alert(

      `Bed Number: ${bed.bedNumber}\n` +

      `Ward: ${bed.ward}\n` +

      `Floor: ${bed.floor}\n` +

      `Room: ${bed.roomNumber}\n` +

      `Type: ${bed.bedType}\n` +

      `Patient: ${patient}\n` +

      `Status: ${bed.status}`

    );

  }


  // =====================================================
  // ASSIGN BED
  // =====================================================

  assignBed(
    bed: Bed
  ): void {

    if (bed.status !== 'Available') {

      alert(
        'Only available beds can be assigned.'
      );

      return;

    }


    const patientName =
      prompt(
        'Enter patient name:'
      );


    if (!patientName?.trim()) {

      return;

    }


    const patientId =
      prompt(
        'Enter patient ID:'
      );


    if (!patientId?.trim()) {

      return;

    }


    bed.patientName =
      patientName.trim();

    bed.patientId =
      patientId.trim();

    bed.admissionDate =
      new Date()
        .toLocaleDateString(
          'en-IN',
          {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
          }
        );

    bed.status =
      'Occupied';


    alert(
      'Bed assigned successfully!'
    );

  }


  // =====================================================
  // RELEASE BED
  // =====================================================

  releaseBed(
    bed: Bed
  ): void {

    if (bed.status !== 'Occupied') {

      return;

    }


    const confirmRelease =
      confirm(
        `Release ${bed.bedNumber} from ${bed.patientName}?`
      );


    if (!confirmRelease) {

      return;

    }


    bed.patientName = '';

    bed.patientId = '';

    bed.admissionDate = '';

    bed.status = 'Available';


    alert(
      'Bed released successfully!'
    );

  }


  // =====================================================
  // DELETE BED
  // =====================================================

  deleteBed(
    bed: Bed
  ): void {

    const confirmDelete =
      confirm(
        `Are you sure you want to delete ${bed.bedNumber}?`
      );


    if (!confirmDelete) {

      return;

    }


    this.beds =
      this.beds.filter(
        b => b.id !== bed.id
      );

  }


  // =====================================================
  // RESET
  // =====================================================

  resetForm(): void {

    this.newBed = {

      bedNumber: '',

      ward: '',

      floor: '',

      roomNumber: '',

      bedType: 'General'

    };

  }

}