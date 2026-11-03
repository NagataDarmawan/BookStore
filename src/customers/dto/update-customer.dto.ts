
import {
    IsEmail,
    IsOptional,
    IsString,
    MaxLength,
} from "class-validator";

export class UpdateCustomerDto {
    @IsOptional()
    @IsString({ message: "Nama harus berupa teks" })
    @MaxLength(150, { message: "Nama maksimal 150 karakter" })
    readonly name?: string;

    @IsOptional()
    @IsEmail({}, { message: "Format email tidak valid" })
    @MaxLength(150, { message: "Email maksimal 150 karakter" })
    readonly email?: string;

    @IsOptional()
    @IsString({ message: "No HP harus berupa teks" })
    @MaxLength(20, { message: "No HP maksimal 20 karakter" })
    readonly phone?: string;
}
