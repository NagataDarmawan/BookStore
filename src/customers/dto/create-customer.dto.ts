
import {
    IsEmail,
    IsNotEmpty,
    IsString,
    MaxLength,
} from "class-validator";

export class CreateCustomerDto {
    @IsNotEmpty({ message: "Nama harus di isi" })
    @IsString({ message: "Nama harus berupa teks" })
    @MaxLength(150, { message: "Nama maksimal 150 karakter" })
    readonly name: string;

    @IsNotEmpty({ message: "Email harus di isi" })
    @IsEmail({}, { message: "Format email tidak valid" })
    @MaxLength(150, { message: "Email maksimal 150 karakter" })
    readonly email: string;

    @IsNotEmpty({ message: "No HP harus di isi" })
    @IsString({ message: "No HP harus berupa teks" })
    @MaxLength(20, { message: "No HP maksimal 20 karakter" })
    readonly phone: string;
}
