import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Medicine {
  id: number;
  medicineId: string;
  name: string;
  category: string;
  manufacturer: string;
  batchNumber: string;
  expiryDate: string;
  quantity: number;
  reorderLevel: number;
  price: number;
  supplier: string;
  status: 'Available' | 'Low Stock' | 'Out of Stock' | 'Expired';
}

@Component({
  selector: 'app-pharmacy',
  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './pharmacy.html',
  styleUrl: './pharmacy.scss'
})
export class Pharmacy {

  // =====================================================
  // SEARCH / FILTER
  // =====================================================

  searchText = '';

  selectedStatus:
    | 'ALL'
    | 'Available'
    | 'Low Stock'
    | 'Out of Stock'
    | 'Expired' = 'ALL';

  selectedCategory = 'ALL';

  showAddMedicine = false;


  // =====================================================
  // MEDICINE DATA
  // =====================================================

  medicines: Medicine[] = [

    {
      id: 1,
      medicineId: 'MED-1001',
      name: 'Paracetamol 500mg',
      category: 'Tablet',
      manufacturer: 'Sun Pharma',
      batchNumber: 'PCM500-A12',
      expiryDate: 'Dec 2027',
      quantity: 250,
      reorderLevel: 50,
      price: 2.50,
      supplier: 'MedPlus Suppliers',
      status: 'Available'
    },

    {
      id: 2,
      medicineId: 'MED-1002',
      name: 'Amoxicillin 500mg',
      category: 'Capsule',
      manufacturer: 'Cipla',
      batchNumber: 'AMX500-B21',
      expiryDate: 'Oct 2027',
      quantity: 42,
      reorderLevel: 50,
      price: 6.75,
      supplier: 'HealthCare Distributors',
      status: 'Low Stock'
    },

    {
      id: 3,
      medicineId: 'MED-1003',
      name: 'Azithromycin 500mg',
      category: 'Tablet',
      manufacturer: 'Zydus',
      batchNumber: 'AZI500-C15',
      expiryDate: 'Aug 2027',
      quantity: 120,
      reorderLevel: 40,
      price: 8.50,
      supplier: 'MedPlus Suppliers',
      status: 'Available'
    },

    {
      id: 4,
      medicineId: 'MED-1004',
      name: 'Insulin Glargine',
      category: 'Injection',
      manufacturer: 'Lupin',
      batchNumber: 'INS-G-458',
      expiryDate: 'Jun 2027',
      quantity: 18,
      reorderLevel: 20,
      price: 425.00,
      supplier: 'LifeCare Pharma',
      status: 'Low Stock'
    },

    {
      id: 5,
      medicineId: 'MED-1005',
      name: 'Pantoprazole 40mg',
      category: 'Tablet',
      manufacturer: 'Dr. Reddy',
      batchNumber: 'PAN40-D11',
      expiryDate: 'Jan 2028',
      quantity: 180,
      reorderLevel: 50,
      price: 4.25,
      supplier: 'HealthCare Distributors',
      status: 'Available'
    },

    {
      id: 6,
      medicineId: 'MED-1006',
      name: 'Ceftriaxone 1g',
      category: 'Injection',
      manufacturer: 'Cipla',
      batchNumber: 'CEF1G-E23',
      expiryDate: 'Sep 2026',
      quantity: 0,
      reorderLevel: 20,
      price: 85.00,
      supplier: 'LifeCare Pharma',
      status: 'Out of Stock'
    },

    {
      id: 7,
      medicineId: 'MED-1007',
      name: 'Ibuprofen 400mg',
      category: 'Tablet',
      manufacturer: 'Abbott',
      batchNumber: 'IBU400-F18',
      expiryDate: 'Nov 2027',
      quantity: 95,
      reorderLevel: 30,
      price: 3.50,
      supplier: 'MedPlus Suppliers',
      status: 'Available'
    },

    {
      id: 8,
      medicineId: 'MED-1008',
      name: 'ORS Solution',
      category: 'Syrup',
      manufacturer: 'FDC',
      batchNumber: 'ORS-GH21',
      expiryDate: 'Jul 2026',
      quantity: 15,
      reorderLevel: 25,
      price: 22.00,
      supplier: 'HealthCare Distributors',
      status: 'Expired'
    },

    {
      id: 9,
      medicineId: 'MED-1009',
      name: 'Diclofenac 50mg',
      category: 'Tablet',
      manufacturer: 'Novartis',
      batchNumber: 'DIC50-H10',
      expiryDate: 'May 2028',
      quantity: 75,
      reorderLevel: 25,
      price: 3.75,
      supplier: 'LifeCare Pharma',
      status: 'Available'
    },

    {
      id: 10,
      medicineId: 'MED-1010',
      name: 'Salbutamol Inhaler',
      category: 'Inhaler',
      manufacturer: 'Cipla',
      batchNumber: 'SAL-I-789',
      expiryDate: 'Mar 2027',
      quantity: 27,
      reorderLevel: 30,
      price: 115.00,
      supplier: 'MedPlus Suppliers',
      status: 'Low Stock'
    }

  ];


  // =====================================================
  // NEW MEDICINE
  // =====================================================

  newMedicine = {

    name: '',

    category: 'Tablet',

    manufacturer: '',

    batchNumber: '',

    expiryDate: '',

    quantity: null as number | null,

    reorderLevel: null as number | null,

    price: null as number | null,

    supplier: ''

  };


  // =====================================================
  // FILTERED MEDICINES
  // =====================================================

  get filteredMedicines(): Medicine[] {

    const search =
      this.searchText
        .toLowerCase()
        .trim();


    return this.medicines.filter(
      medicine => {

        const matchesSearch =
          !search ||

          medicine.name
            .toLowerCase()
            .includes(search) ||

          medicine.medicineId
            .toLowerCase()
            .includes(search) ||

          medicine.manufacturer
            .toLowerCase()
            .includes(search) ||

          medicine.batchNumber
            .toLowerCase()
            .includes(search);


        const matchesStatus =
          this.selectedStatus === 'ALL' ||

          medicine.status ===
          this.selectedStatus;


        const matchesCategory =
          this.selectedCategory === 'ALL' ||

          medicine.category ===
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

  get totalMedicines(): number {

    return this.medicines.length;

  }


  get availableMedicines(): number {

    return this.medicines.filter(
      medicine =>
        medicine.status === 'Available'
    ).length;

  }


  get lowStockMedicines(): number {

    return this.medicines.filter(
      medicine =>
        medicine.status === 'Low Stock'
    ).length;

  }


  get outOfStockMedicines(): number {

    return this.medicines.filter(
      medicine =>
        medicine.status === 'Out of Stock'
    ).length;

  }


  get expiredMedicines(): number {

    return this.medicines.filter(
      medicine =>
        medicine.status === 'Expired'
    ).length;

  }


  // =====================================================
  // OPEN ADD MEDICINE
  // =====================================================

  openAddMedicine(): void {

    this.showAddMedicine = true;

  }


  // =====================================================
  // CLOSE ADD MEDICINE
  // =====================================================

  closeAddMedicine(): void {

    this.showAddMedicine = false;

    this.resetForm();

  }


  // =====================================================
  // ADD MEDICINE
  // =====================================================

  addMedicine(): void {

    if (

      !this.newMedicine.name.trim() ||

      !this.newMedicine.manufacturer.trim() ||

      !this.newMedicine.batchNumber.trim() ||

      !this.newMedicine.expiryDate.trim() ||

      !this.newMedicine.supplier.trim()

    ) {

      alert(
        'Please fill all required medicine details.'
      );

      return;

    }


    const nextNumber =
      1001 + this.medicines.length;


    const quantity =
      this.newMedicine.quantity || 0;


    const reorderLevel =
      this.newMedicine.reorderLevel || 0;


    let status:
      | 'Available'
      | 'Low Stock'
      | 'Out of Stock' =
      'Available';


    if (quantity === 0) {

      status = 'Out of Stock';

    }
    else if (
      quantity <= reorderLevel
    ) {

      status = 'Low Stock';

    }


    const medicine: Medicine = {

      id: Date.now(),

      medicineId:
        `MED-${nextNumber}`,

      name:
        this.newMedicine.name.trim(),

      category:
        this.newMedicine.category,

      manufacturer:
        this.newMedicine.manufacturer.trim(),

      batchNumber:
        this.newMedicine.batchNumber.trim(),

      expiryDate:
        this.newMedicine.expiryDate.trim(),

      quantity,

      reorderLevel,

      price:
        this.newMedicine.price || 0,

      supplier:
        this.newMedicine.supplier.trim(),

      status

    };


    this.medicines.unshift(
      medicine
    );


    alert(
      'Medicine added successfully!'
    );


    this.closeAddMedicine();

  }


  // =====================================================
  // VIEW MEDICINE
  // =====================================================

  viewMedicine(
    medicine: Medicine
  ): void {

    alert(

      `Medicine: ${medicine.name}\n` +

      `Medicine ID: ${medicine.medicineId}\n` +

      `Category: ${medicine.category}\n` +

      `Manufacturer: ${medicine.manufacturer}\n` +

      `Batch: ${medicine.batchNumber}\n` +

      `Expiry: ${medicine.expiryDate}\n` +

      `Quantity: ${medicine.quantity}\n` +

      `Price: ₹${medicine.price}\n` +

      `Supplier: ${medicine.supplier}\n` +

      `Status: ${medicine.status}`

    );

  }


  // =====================================================
  // STOCK UPDATE
  // =====================================================

  updateStock(
    medicine: Medicine
  ): void {

    const value =
      prompt(
        `Enter new quantity for ${medicine.name}:`
      );


    if (value === null) {

      return;

    }


    const quantity =
      Number(value);


    if (
      !Number.isFinite(quantity) ||
      quantity < 0
    ) {

      alert(
        'Please enter a valid quantity.'
      );

      return;

    }


    medicine.quantity = quantity;


    if (quantity === 0) {

      medicine.status =
        'Out of Stock';

    }
    else if (
      quantity <= medicine.reorderLevel
    ) {

      medicine.status =
        'Low Stock';

    }
    else {

      medicine.status =
        'Available';

    }


    alert(
      'Stock updated successfully!'
    );

  }


  // =====================================================
  // DELETE MEDICINE
  // =====================================================

  deleteMedicine(
    medicine: Medicine
  ): void {

    const confirmDelete =
      confirm(
        `Are you sure you want to delete ${medicine.name}?`
      );


    if (!confirmDelete) {

      return;

    }


    this.medicines =
      this.medicines.filter(
        item =>
          item.id !== medicine.id
      );

  }


  // =====================================================
  // RESET FORM
  // =====================================================

  resetForm(): void {

    this.newMedicine = {

      name: '',

      category: 'Tablet',

      manufacturer: '',

      batchNumber: '',

      expiryDate: '',

      quantity: null,

      reorderLevel: null,

      price: null,

      supplier: ''

    };

  }

}