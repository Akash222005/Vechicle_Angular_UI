import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { VehicleService } from '../../Services/vehicle.services';
import { MatSnackBar } from '@angular/material/snack-bar';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogContent,
} from '@angular/material/dialog';

import { VehicleMaster } from '../../Models/vehicle';
import { SelectOnFocusDirective } from "../../custom-direcvtives/select-on-focus.directive";

@Component({
  selector: 'app-vehicle-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatSelectModule,
    MatIconModule,
    SelectOnFocusDirective,
    MatDialogContent
  ],
  templateUrl: './veh-form.component.html',
  styleUrls: ['./veh-form.component.css']
})
export class VehicleFormComponent implements OnInit {

  form!: FormGroup;

  isEdit = false;
  id!: number;
  isSubmitted = false;

  vehicleTypes: string[] = [
    'Car',
    'Bike',
    'SUV',
    'Van',
    'Truck'
  ];

  fuelTypes: string[] = [
    'Petrol',
    'Diesel',
    'CNG',
    'Electric',
    'Hybrid'
  ];

  transmissions: string[] = [
    'Manual',
    'Automatic'
  ];

  constructor(
    private fb: FormBuilder,
    private service: VehicleService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<VehicleFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  get f() {
    return this.form.controls;
  }

  ngOnInit(): void {

    this.form = this.fb.group({

      vehicleNumber: ['', [
        Validators.required,
        Validators.minLength(1),
        Validators.maxLength(20)
      ]],

      vehicleModel: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100)
      ]],

      vehicleType: ['', Validators.required],

      fuelType: ['', Validators.required],

      transmission: ['', Validators.required],

      seatingCapacity: [
        0,
        [
          Validators.required,
          Validators.min(1)
        ]
      ],

      rentPerDay: [
        0,
        [
          Validators.required,
          Validators.min(1)
        ]
      ],

      location: ['', [
        Validators.required,
        Validators.maxLength(50)
      ]],

      isAvailable: [true],

      isActive: [true]

    });

    if (this.data) {
      this.isEdit = true;
      this.id = this.data.vehicleId;
      this.form.patchValue(this.data);
    }
  }

  submit() {

    this.isSubmitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue = this.form.value;

    const payload: VehicleMaster = {

      ...formValue,

      seatingCapacity: Number(formValue.seatingCapacity),
      rentPerDay: Number(formValue.rentPerDay),
      isAvailable: formValue.isAvailable === true,
      isActive: formValue.isActive === true

    };

    if (this.isEdit) {

      this.service.Update(this.id, payload).subscribe({

        next: () => {
          this.dialogRef.close(true);
        },

        error: () => {
          this.snackBar.open(
            'Error updating vehicle',
            'Close',
            { duration: 3000 }
          );
        }

      });

    } else {

      this.service.Create(payload).subscribe({

        next: () => {
          this.dialogRef.close(true);
        },

        error: () => {
          this.snackBar.open(
            'Error creating vehicle',
            'Close',
            { duration: 3000 }
          );
        }

      });

    }

  }

  allowOnlyNumbers(event: KeyboardEvent) {

    const charCode = event.key;

    if (!/^[0-9.]$/.test(charCode)) {
      event.preventDefault();
    }

  }

}