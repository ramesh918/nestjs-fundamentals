
import { IsString, IsNumber, Min, Max, IsLongitude, IsLatitude } from "class-validator";
export class CreateReportDto {
        @IsString()
        price: number;

        @IsString()
        make: string;

        @IsString()
        model: string

        @IsNumber()
        @Min(1900)
        @Max(2100)
        year: number


        @IsNumber()
        @Min(0)
        @Max(100000)
        mileage: number


        @IsLongitude()
        lng: number

        @IsLatitude()
        lat: number

}