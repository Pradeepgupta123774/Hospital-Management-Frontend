import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Invoice {
  id: number;
  invoiceId: string;
  patientName: string;
  patientId: string;
  service: string;
  department: string;
  doctor: string;
  invoiceDate: string;
  dueDate: string;
  amount: number;
  paidAmount: number;
  paymentMethod: string;
  status: 'Paid' | 'Pending' | 'Partially Paid' | 'Cancelled';
}

@Component({
  selector: 'app-billing',
  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './billing.html',
  styleUrl: './billing.scss'
})
export class Billing {

  // =====================================================
  // SEARCH / FILTER
  // =====================================================

  searchText = '';

  selectedStatus:
    | 'ALL'
    | 'Paid'
    | 'Pending'
    | 'Partially Paid'
    | 'Cancelled' = 'ALL';

  selectedDepartment = 'ALL';

  showAddInvoice = false;


  // =====================================================
  // INVOICE DATA
  // =====================================================

  invoices: Invoice[] = [

    {
      id: 1,
      invoiceId: 'INV-1001',
      patientName: 'Rahul Kumar',
      patientId: 'PID-1001',
      service: 'Cardiology Consultation',
      department: 'Cardiology',
      doctor: 'Dr. Amit Sharma',
      invoiceDate: '12 Aug 2026',
      dueDate: '12 Aug 2026',
      amount: 2500,
      paidAmount: 2500,
      paymentMethod: 'UPI',
      status: 'Paid'
    },

    {
      id: 2,
      invoiceId: 'INV-1002',
      patientName: 'Priya Singh',
      patientId: 'PID-1002',
      service: 'General Consultation',
      department: 'General Medicine',
      doctor: 'Dr. Sandeep Kumar',
      invoiceDate: '12 Aug 2026',
      dueDate: '15 Aug 2026',
      amount: 1500,
      paidAmount: 0,
      paymentMethod: 'Cash',
      status: 'Pending'
    },

    {
      id: 3,
      invoiceId: 'INV-1003',
      patientName: 'Amit Verma',
      patientId: 'PID-1003',
      service: 'Orthopedic Treatment',
      department: 'Orthopedics',
      doctor: 'Dr. Rajesh Singh',
      invoiceDate: '11 Aug 2026',
      dueDate: '14 Aug 2026',
      amount: 8500,
      paidAmount: 5000,
      paymentMethod: 'Card',
      status: 'Partially Paid'
    },

    {
      id: 4,
      invoiceId: 'INV-1004',
      patientName: 'Neha Gupta',
      patientId: 'PID-1004',
      service: 'Gynecology Consultation',
      department: 'Gynecology',
      doctor: 'Dr. Neha Verma',
      invoiceDate: '12 Aug 2026',
      dueDate: '12 Aug 2026',
      amount: 3200,
      paidAmount: 3200,
      paymentMethod: 'UPI',
      status: 'Paid'
    },

    {
      id: 5,
      invoiceId: 'INV-1005',
      patientName: 'Suresh Mishra',
      patientId: 'PID-1005',
      service: 'Pediatric Consultation',
      department: 'Pediatrics',
      doctor: 'Dr. Priya Gupta',
      invoiceDate: '10 Aug 2026',
      dueDate: '13 Aug 2026',
      amount: 1800,
      paidAmount: 0,
      paymentMethod: 'Cash',
      status: 'Pending'
    },

    {
      id: 6,
      invoiceId: 'INV-1006',
      patientName: 'Ravi Sharma',
      patientId: 'PID-1006',
      service: 'Emergency Treatment',
      department: 'Emergency',
      doctor: 'Dr. Ankit Verma',
      invoiceDate: '12 Aug 2026',
      dueDate: '12 Aug 2026',
      amount: 12500,
      paidAmount: 12500,
      paymentMethod: 'Card',
      status: 'Paid'
    },

    {
      id: 7,
      invoiceId: 'INV-1007',
      patientName: 'Vikas Yadav',
      patientId: 'PID-1007',
      service: 'Neurology Consultation',
      department: 'Neurology',
      doctor: 'Dr. Raj Malhotra',
      invoiceDate: '09 Aug 2026',
      dueDate: '12 Aug 2026',
      amount: 4500,
      paidAmount: 2500,
      paymentMethod: 'UPI',
      status: 'Partially Paid'
    },

    {
      id: 8,
      invoiceId: 'INV-1008',
      patientName: 'Pooja Verma',
      patientId: 'PID-1008',
      service: 'ENT Consultation',
      department: 'ENT',
      doctor: 'Dr. Rakesh Gupta',
      invoiceDate: '08 Aug 2026',
      dueDate: '10 Aug 2026',
      amount: 2200,
      paidAmount: 0,
      paymentMethod: 'Cash',
      status: 'Cancelled'
    },

    {
      id: 9,
      invoiceId: 'INV-1009',
      patientName: 'Manish Kumar',
      patientId: 'PID-1009',
      service: 'Laboratory Tests',
      department: 'Laboratory',
      doctor: 'Dr. Amit Sharma',
      invoiceDate: '12 Aug 2026',
      dueDate: '12 Aug 2026',
      amount: 1850,
      paidAmount: 1850,
      paymentMethod: 'UPI',
      status: 'Paid'
    },

    {
      id: 10,
      invoiceId: 'INV-1010',
      patientName: 'Anjali Singh',
      patientId: 'PID-1010',
      service: 'Pharmacy',
      department: 'Pharmacy',
      doctor: 'Dr. Sandeep Kumar',
      invoiceDate: '12 Aug 2026',
      dueDate: '12 Aug 2026',
      amount: 1250,
      paidAmount: 750,
      paymentMethod: 'Cash',
      status: 'Partially Paid'
    }

  ];


  // =====================================================
  // NEW INVOICE
  // =====================================================

  newInvoice = {

    patientName: '',

    patientId: '',

    service: '',

    department: 'General Medicine',

    doctor: '',

    invoiceDate: '',

    dueDate: '',

    amount: null as number | null,

    paymentMethod: 'Cash'

  };


  // =====================================================
  // FILTERED INVOICES
  // =====================================================

  get filteredInvoices(): Invoice[] {

    const search =
      this.searchText
        .toLowerCase()
        .trim();


    return this.invoices.filter(
      invoice => {

        const matchesSearch =
          !search ||

          invoice.invoiceId
            .toLowerCase()
            .includes(search) ||

          invoice.patientName
            .toLowerCase()
            .includes(search) ||

          invoice.patientId
            .toLowerCase()
            .includes(search) ||

          invoice.service
            .toLowerCase()
            .includes(search) ||

          invoice.doctor
            .toLowerCase()
            .includes(search);


        const matchesStatus =
          this.selectedStatus === 'ALL' ||

          invoice.status ===
          this.selectedStatus;


        const matchesDepartment =
          this.selectedDepartment === 'ALL' ||

          invoice.department ===
          this.selectedDepartment;


        return (
          matchesSearch &&
          matchesStatus &&
          matchesDepartment
        );

      }
    );

  }


  // =====================================================
  // STATISTICS
  // =====================================================

  get totalInvoices(): number {

    return this.invoices.length;

  }


  get totalRevenue(): number {

    return this.invoices
      .filter(invoice =>
        invoice.status !== 'Cancelled'
      )
      .reduce(
        (total, invoice) =>
          total + invoice.paidAmount,
        0
      );

  }


  get pendingAmount(): number {

    return this.invoices
      .filter(invoice =>
        invoice.status !== 'Cancelled'
      )
      .reduce(
        (total, invoice) =>
          total +
          (invoice.amount - invoice.paidAmount),
        0
      );

  }


  get paidInvoices(): number {

    return this.invoices.filter(
      invoice =>
        invoice.status === 'Paid'
    ).length;

  }


  get pendingInvoices(): number {

    return this.invoices.filter(
      invoice =>
        invoice.status === 'Pending' ||
        invoice.status === 'Partially Paid'
    ).length;

  }


  // =====================================================
  // OPEN ADD INVOICE
  // =====================================================

  openAddInvoice(): void {

    this.showAddInvoice = true;

  }


  // =====================================================
  // CLOSE ADD INVOICE
  // =====================================================

  closeAddInvoice(): void {

    this.showAddInvoice = false;

    this.resetForm();

  }


  // =====================================================
  // ADD INVOICE
  // =====================================================

  addInvoice(): void {

    if (

      !this.newInvoice.patientName.trim() ||

      !this.newInvoice.patientId.trim() ||

      !this.newInvoice.service.trim() ||

      !this.newInvoice.doctor.trim() ||

      !this.newInvoice.invoiceDate.trim() ||

      !this.newInvoice.dueDate.trim()

    ) {

      alert(
        'Please fill all required billing details.'
      );

      return;

    }


    const nextNumber =
      1001 + this.invoices.length;


    const amount =
      this.newInvoice.amount || 0;


    const invoice: Invoice = {

      id: Date.now(),

      invoiceId:
        `INV-${nextNumber}`,

      patientName:
        this.newInvoice.patientName.trim(),

      patientId:
        this.newInvoice.patientId.trim(),

      service:
        this.newInvoice.service.trim(),

      department:
        this.newInvoice.department,

      doctor:
        this.newInvoice.doctor.trim(),

      invoiceDate:
        this.newInvoice.invoiceDate.trim(),

      dueDate:
        this.newInvoice.dueDate.trim(),

      amount,

      paidAmount:
        0,

      paymentMethod:
        this.newInvoice.paymentMethod,

      status:
        'Pending'

    };


    this.invoices.unshift(invoice);


    alert(
      'Invoice created successfully!'
    );


    this.closeAddInvoice();

  }


  // =====================================================
  // VIEW INVOICE
  // =====================================================

  viewInvoice(
    invoice: Invoice
  ): void {

    const dueAmount =
      invoice.amount -
      invoice.paidAmount;


    alert(

      `Invoice ID: ${invoice.invoiceId}\n` +

      `Patient: ${invoice.patientName}\n` +

      `Patient ID: ${invoice.patientId}\n` +

      `Service: ${invoice.service}\n` +

      `Department: ${invoice.department}\n` +

      `Doctor: ${invoice.doctor}\n` +

      `Invoice Date: ${invoice.invoiceDate}\n` +

      `Due Date: ${invoice.dueDate}\n` +

      `Total Amount: ₹${invoice.amount}\n` +

      `Paid: ₹${invoice.paidAmount}\n` +

      `Due: ₹${dueAmount}\n` +

      `Payment Method: ${invoice.paymentMethod}\n` +

      `Status: ${invoice.status}`

    );

  }


  // =====================================================
  // RECORD PAYMENT
  // =====================================================

  recordPayment(
    invoice: Invoice
  ): void {

    const dueAmount =
      invoice.amount -
      invoice.paidAmount;


    if (dueAmount <= 0) {

      alert(
        'This invoice is already fully paid.'
      );

      return;

    }


    const value =
      prompt(
        `Enter payment amount. Due amount: ₹${dueAmount}`
      );


    if (value === null) {

      return;

    }


    const payment =
      Number(value);


    if (
      !Number.isFinite(payment) ||
      payment <= 0
    ) {

      alert(
        'Please enter a valid payment amount.'
      );

      return;

    }


    if (payment > dueAmount) {

      alert(
        `Payment cannot exceed due amount of ₹${dueAmount}.`
      );

      return;

    }


    invoice.paidAmount += payment;


    if (
      invoice.paidAmount >=
      invoice.amount
    ) {

      invoice.status = 'Paid';

    }
    else {

      invoice.status =
        'Partially Paid';

    }


    alert(
      'Payment recorded successfully!'
    );

  }


  // =====================================================
  // DELETE INVOICE
  // =====================================================

  deleteInvoice(
    invoice: Invoice
  ): void {

    const confirmDelete =
      confirm(
        `Are you sure you want to delete ${invoice.invoiceId}?`
      );


    if (!confirmDelete) {

      return;

    }


    this.invoices =
      this.invoices.filter(
        item =>
          item.id !== invoice.id
      );

  }


  // =====================================================
  // RESET FORM
  // =====================================================

  resetForm(): void {

    this.newInvoice = {

      patientName: '',

      patientId: '',

      service: '',

      department: 'General Medicine',

      doctor: '',

      invoiceDate: '',

      dueDate: '',

      amount: null,

      paymentMethod: 'Cash'

    };

  }

}