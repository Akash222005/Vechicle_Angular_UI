import { Injectable, signal } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { VehicleMaster } from "../Models/vehicle";
import { PagedResult } from "../Models/page-result";

@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  private apiUrl = "http://localhost:5057/api/Vehicle";

  vehicles = signal<VehicleMaster[]>([]);

  constructor(private http: HttpClient) { }

  getAllPagedVehicle(
    vehicleNumber: string,
    vehicleModel: string,
    vehicleType: string,
    location: string,
    isAvailable: boolean | null,
    pageNumber: number,
    pageSize: number
  ): Observable<PagedResult<VehicleMaster>> {

    let params = new HttpParams()
      .set('vehicleNumber', vehicleNumber || '')
      .set('vehicleModel', vehicleModel || '')
      .set('vehicleType', vehicleType || '')
      .set('location', location || '')
      .set('isAvailable', isAvailable != null ? isAvailable.toString() : '')
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);

    return this.http.get<PagedResult<VehicleMaster>>(
      `${this.apiUrl}/GetAllPaged`,
      { params }
    );
  }

  GetAll(): Observable<VehicleMaster[]> {
    return this.http.get<VehicleMaster[]>(`${this.apiUrl}/GetAll`);
  }

  GetById(vehicleId: number): Observable<VehicleMaster> {
    return this.http.get<VehicleMaster>(`${this.apiUrl}/GetById/${vehicleId}`);
  }

  Create(request: VehicleMaster): Observable<number> {
    return this.http.post<number>(`${this.apiUrl}/Create`, request);
  }

  Update(vehicleId: number, request: VehicleMaster): Observable<boolean> {
    return this.http.put<boolean>(`${this.apiUrl}/Update/${vehicleId}`, request);
  }

  Delete(vehicleId: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/Delete/${vehicleId}`);
  }
}