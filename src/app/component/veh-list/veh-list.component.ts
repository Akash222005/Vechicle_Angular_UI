import { Component, OnInit, signal, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { firstValueFrom } from "rxjs";
import { debounceTime, distinctUntilChanged } from "rxjs/operators";

import { VehicleService } from "../../Services/vehicle.services";
import { VehicleMaster } from "../../Models/vehicle";

import { MatTableModule, MatTableDataSource } from "@angular/material/table";
import { MatButtonModule } from "@angular/material/button";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatPaginator, MatPaginatorModule } from "@angular/material/paginator";
import { MatSort, MatSortModule } from "@angular/material/sort";

import { ConfirmDialogComponent } from "../../shared/confirm-dialog.component";
import { VehicleFormComponent } from "../veh-form/veh-form.component";
import { PagedResult } from "../../Models/page-result";

@Component({
  selector: "app-vehicle-list",
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatTableModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatSortModule
  ],
  templateUrl: "./veh-list.component.html",
  styleUrls: ["./veh-list.component.css"]
})
export class VehicleListComponent implements OnInit {

  vehicles = signal<VehicleMaster[]>([]);

  dataSource!: MatTableDataSource<VehicleMaster>;

  displayedColumns: string[] = [
    "vehicleNumber",
    "vehicleModel",
    "vehicleType",
    "fuelType",
    "transmission",
    "seatingCapacity",
    "rentPerDay",
    "location",
    "isAvailable",
    "isActive",
    "actions"
  ];

  isLoading = false;

  filterForm!: FormGroup;

  pageSize = 10;
  pageIndex = 0;
  totalRecords = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private service: VehicleService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initFilterForm();
    this.loadVehicles();
  }

  initFilterForm() {

    this.filterForm = this.fb.group({
      vehicleNumber: [""],
      vehicleModel: [""],
      vehicleType: [""],
      fuelType: [""],
      location: [""]
    });

    this.filterForm.valueChanges
      .pipe(
        debounceTime(400),
        distinctUntilChanged()
      )
      .subscribe(() => {
        this.pageIndex = 0;
        this.loadVehicles();
      });

  }

  clearFilters() {

    this.filterForm.reset({
      vehicleNumber: "",
      vehicleModel: "",
      vehicleType: "",
      fuelType: "",
      location: ""
    });

    this.pageIndex = 0;
    this.loadVehicles();

  }

  onPageChange(event: any) {

    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;

    this.loadVehicles();

  }

  async loadVehicles() {

    this.isLoading = true;

    try {

      const filter = this.filterForm.value || {};

      const res: PagedResult<VehicleMaster> = await firstValueFrom(
        this.service.getAllPagedVehicle(
          filter.vehicleNumber,
          filter.vehicleModel,
          filter.vehicleType,
          filter.fuelType,
          filter.location,
          this.pageIndex + 1,
          this.pageSize
        )
      );

      this.vehicles.set(res?.data ?? []);

      this.totalRecords = res.totalRecords;

      this.dataSource = new MatTableDataSource(res?.data ?? []);

      setTimeout(() => {
        this.dataSource.sort = this.sort;
      });

    }
    catch {

      this.snackBar.open(
        "Vehicle Loading Error",
        "Close",
        {
          duration: 3000
        }
      );

    }
    finally {

      this.isLoading = false;

    }

  }

  async delete(id: number, vehicleNumber: string) {

    const dialogRef = this.dialog.open(
      ConfirmDialogComponent,
      {
        width: "350px",
        data: { name: vehicleNumber }
      }
    );

    const result = await firstValueFrom(dialogRef.afterClosed());

    if (!result) return;

    try {

      await firstValueFrom(this.service.Delete(id));

      this.snackBar.open(
        "Vehicle deleted successfully",
        "Close",
        {
          duration: 3000
        }
      );

      await this.loadVehicles();

      this.clearFilters();

    }
    catch {

      this.snackBar.open(
        "Vehicle delete error",
        "Close",
        {
          duration: 3000
        }
      );

    }

  }

  openAddDialog() {

    const dialogRef = this.dialog.open(
      VehicleFormComponent,
      {
        width: "900px",
        maxHeight: "90vh",
        panelClass: "custom-dialog",
        autoFocus: false,
        data: null
      }
    );

    dialogRef.afterClosed().subscribe(result => {

      if (result) {

        this.snackBar.open(
          "Vehicle created successfully",
          "Close",
          {
            duration: 3000
          }
        );

        this.loadVehicles();

      }

    });

  }

  openEditDialog(vehicle: VehicleMaster) {

    const dialogRef = this.dialog.open(
      VehicleFormComponent,
      {
        width: "900px",
        maxHeight: "90vh",
        panelClass: "custom-dialog",
        autoFocus: false,
        data: vehicle
      }
    );

    dialogRef.afterClosed().subscribe(result => {

      if (result === true) {

        this.snackBar.open(
          "Vehicle updated successfully",
          "Close",
          {
            duration: 3000
          }
        );

        this.loadVehicles();

      }

    });

  }

}