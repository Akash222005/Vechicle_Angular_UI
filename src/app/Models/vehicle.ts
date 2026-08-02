export interface VehicleMaster {
    vehicleId: number;
    vehicleNumber: string;
    vehicleModel: string;
    vehicleType: string;
    fuelType: string;
    transmission: string;
    seatingCapacity: number;
    rentPerDay: number;
    location: string;
    isAvailable: boolean;
    isActive: boolean;
    createdBy?: string;
    createdDate?: string;
    updatedBy?: string;
    updatedDate?: string;
}