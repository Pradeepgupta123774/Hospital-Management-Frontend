import {
  Component
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';


interface LabTest {

  id: number;

  testId: string;

  patientName: string;

  patientId: string;

  testName: string;

  category: string;

  doctor: string;

  sample: string;

  testDate: string;

  result: string;

  amount: number;

  status:
    | 'Pending'
    | 'In Progress'
    | 'Completed'
    | 'Cancelled';

}


@Component({

  selector: 'app-laboratory',

  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './laboratory.html',

  styleUrl: './laboratory.scss'

})
export class Laboratory {


  // =====================================================
  // SEARCH / FILTER
  // =====================================================

  searchText = '';

  selectedStatus:
    | 'ALL'
    | 'Pending'
    | 'In Progress'
    | 'Completed'
    | 'Cancelled' = 'ALL';

  selectedCategory = 'ALL';

  showAddTest = false;


  // =====================================================
  // LAB TEST DATA
  // =====================================================

  labTests: LabTest[] = [

    {
      id: 1,
      testId: 'LAB-1001',
      patientName: 'Rahul Kumar',
      patientId: 'PID-1001',
      testName: 'Complete Blood Count',
      category: 'Hematology',
      doctor: 'Dr. Amit Sharma',
      sample: 'Blood',
      testDate: '12 Aug 2026',
      result: 'Normal',
      amount: 450,
      status: 'Completed'
    },

    {
      id: 2,
      testId: 'LAB-1002',
      patientName: 'Priya Singh',
      patientId: 'PID-1002',
      testName: 'Liver Function Test',
      category: 'Biochemistry',
      doctor: 'Dr. Sandeep Kumar',
      sample: 'Blood',
      testDate: '12 Aug 2026',
      result: 'Pending',
      amount: 750,
      status: 'Pending'
    },

    {
      id: 3,
      testId: 'LAB-1003',
      patientName: 'Amit Verma',
      patientId: 'PID-1003',
      testName: 'Kidney Function Test',
      category: 'Biochemistry',
      doctor: 'Dr. Rajesh Singh',
      sample: 'Blood',
      testDate: '11 Aug 2026',
      result: 'Normal',
      amount: 650,
      status: 'Completed'
    },

    {
      id: 4,
      testId: 'LAB-1004',
      patientName: 'Neha Gupta',
      patientId: 'PID-1004',
      testName: 'Thyroid Profile',
      category: 'Hormones',
      doctor: 'Dr. Neha Verma',
      sample: 'Blood',
      testDate: '12 Aug 2026',
      result: 'Processing',
      amount: 550,
      status: 'In Progress'
    },

    {
      id: 5,
      testId: 'LAB-1005',
      patientName: 'Suresh Mishra',
      patientId: 'PID-1005',
      testName: 'Urine Routine',
      category: 'Pathology',
      doctor: 'Dr. Priya Gupta',
      sample: 'Urine',
      testDate: '12 Aug 2026',
      result: 'Pending',
      amount: 250,
      status: 'Pending'
    },

    {
      id: 6,
      testId: 'LAB-1006',
      patientName: 'Ravi Sharma',
      patientId: 'PID-1006',
      testName: 'Blood Sugar',
      category: 'Biochemistry',
      doctor: 'Dr. Ankit Verma',
      sample: 'Blood',
      testDate: '12 Aug 2026',
      result: '98 mg/dL',
      amount: 180,
      status: 'Completed'
    },

    {
      id: 7,
      testId: 'LAB-1007',
      patientName: 'Vikas Yadav',
      patientId: 'PID-1007',
      testName: 'X-Ray Chest',
      category: 'Radiology',
      doctor: 'Dr. Raj Malhotra',
      sample: 'X-Ray',
      testDate: '11 Aug 2026',
      result: 'Normal',
      amount: 900,
      status: 'Completed'
    },

    {
      id: 8,
      testId: 'LAB-1008',
      patientName: 'Pooja Verma',
      patientId: 'PID-1008',
      testName: 'MRI Brain',
      category: 'Radiology',
      doctor: 'Dr. Rakesh Gupta',
      sample: 'MRI',
      testDate: '12 Aug 2026',
      result: 'Processing',
      amount: 4500,
      status: 'In Progress'
    },

    {
      id: 9,
      testId: 'LAB-1009',
      patientName: 'Manish Kumar',
      patientId: 'PID-1009',
      testName: 'Lipid Profile',
      category: 'Biochemistry',
      doctor: 'Dr. Amit Sharma',
      sample: 'Blood',
      testDate: '10 Aug 2026',
      result: 'High Cholesterol',
      amount: 600,
      status: 'Completed'
    },

    {
      id: 10,
      testId: 'LAB-1010',
      patientName: 'Anjali Singh',
      patientId: 'PID-1010',
      testName: 'ECG',
      category: 'Cardiology',
      doctor: 'Dr. Amit Sharma',
      sample: 'ECG',
      testDate: '12 Aug 2026',
      result: 'Pending',
      amount: 500,
      status: 'Cancelled'
    }

  ];


  // =====================================================
  // NEW TEST
  // =====================================================

  newTest = {

    patientName: '',

    patientId: '',

    testName: '',

    category: 'Hematology',

    doctor: '',

    sample: 'Blood',

    testDate: '',

    amount: null as number | null

  };


  // =====================================================
  // FILTERED TESTS
  // =====================================================

  get filteredTests(): LabTest[] {

    const search =
      this.searchText
        .toLowerCase()
        .trim();


    return this.labTests.filter(
      test => {

        const matchesSearch =

          !search ||

          test.patientName
            .toLowerCase()
            .includes(search) ||

          test.patientId
            .toLowerCase()
            .includes(search) ||

          test.testId
            .toLowerCase()
            .includes(search) ||

          test.testName
            .toLowerCase()
            .includes(search) ||

          test.doctor
            .toLowerCase()
            .includes(search);


        const matchesStatus =

          this.selectedStatus === 'ALL' ||

          test.status ===
          this.selectedStatus;


        const matchesCategory =

          this.selectedCategory === 'ALL' ||

          test.category ===
          this.selectedCategory;


        return (
          matchesSearch &&
          matchesStatus &&
          matchesCategory
        );

      }
    );

  }


  // =====================================================
  // STATISTICS
  // =====================================================

  get totalTests(): number {

    return this.labTests.length;

  }


  get pendingTests(): number {

    return this.labTests.filter(
      test =>
        test.status === 'Pending'
    ).length;

  }


  get inProgressTests(): number {

    return this.labTests.filter(
      test =>
        test.status === 'In Progress'
    ).length;

  }


  get completedTests(): number {

    return this.labTests.filter(
      test =>
        test.status === 'Completed'
    ).length;

  }


  get cancelledTests(): number {

    return this.labTests.filter(
      test =>
        test.status === 'Cancelled'
    ).length;

  }


  // =====================================================
  // OPEN ADD TEST
  // =====================================================

  openAddTest(): void {

    this.showAddTest = true;

  }


  // =====================================================
  // CLOSE ADD TEST
  // =====================================================

  closeAddTest(): void {

    this.showAddTest = false;

    this.resetForm();

  }


  // =====================================================
  // ADD TEST
  // =====================================================

  addTest(): void {

    if (

      !this.newTest.patientName.trim() ||

      !this.newTest.patientId.trim() ||

      !this.newTest.testName.trim() ||

      !this.newTest.doctor.trim() ||

      !this.newTest.testDate.trim()

    ) {

      alert(
        'Please fill all required laboratory details.'
      );

      return;

    }


    const nextNumber =
      1001 + this.labTests.length;


    const test: LabTest = {

      id: Date.now(),

      testId:
        `LAB-${nextNumber}`,

      patientName:
        this.newTest.patientName.trim(),

      patientId:
        this.newTest.patientId.trim(),

      testName:
        this.newTest.testName.trim(),

      category:
        this.newTest.category,

      doctor:
        this.newTest.doctor.trim(),

      sample:
        this.newTest.sample,

      testDate:
        this.newTest.testDate.trim(),

      result:
        'Pending',

      amount:
        this.newTest.amount || 0,

      status:
        'Pending'

    };


    this.labTests.unshift(test);


    alert(
      'Laboratory test added successfully!'
    );


    this.closeAddTest();

  }


  // =====================================================
  // VIEW TEST
  // =====================================================

  viewTest(test: LabTest): void {

    alert(

      `Test ID: ${test.testId}\n` +

      `Patient: ${test.patientName}\n` +

      `Patient ID: ${test.patientId}\n` +

      `Test: ${test.testName}\n` +

      `Category: ${test.category}\n` +

      `Doctor: ${test.doctor}\n` +

      `Sample: ${test.sample}\n` +

      `Date: ${test.testDate}\n` +

      `Result: ${test.result}\n` +

      `Amount: ₹${test.amount}\n` +

      `Status: ${test.status}`

    );

  }


  // =====================================================
  // UPDATE STATUS
  // =====================================================

  updateStatus(test: LabTest): void {

    if (
      test.status === 'Pending'
    ) {

      test.status =
        'In Progress';

      test.result =
        'Processing';

    }

    else if (
      test.status === 'In Progress'
    ) {

      test.status =
        'Completed';

      test.result =
        'Normal';

    }

    else {

      return;

    }


    alert(
      `Test status updated to ${test.status}.`
    );

  }


  // =====================================================
  // DELETE TEST
  // =====================================================

  deleteTest(test: LabTest): void {

    const confirmDelete =
      confirm(
        `Are you sure you want to delete ${test.testId}?`
      );


    if (!confirmDelete) {

      return;

    }


    this.labTests =
      this.labTests.filter(
        item =>
          item.id !== test.id
      );

  }


  // =====================================================
  // RESET FORM
  // =====================================================

  resetForm(): void {

    this.newTest = {

      patientName: '',

      patientId: '',

      testName: '',

      category: 'Hematology',

      doctor: '',

      sample: 'Blood',

      testDate: '',

      amount: null

    };

  }

}