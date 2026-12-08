import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class CreateUserDto {
    @IsString({ message: "Nama harus berupa teks" })
    @IsNotEmpty({ message: "Nama harus di isi" })
    readonly nama: string;

    @IsEmail({}, { message: "Format email tidak valid" })
    @IsNotEmpty({ message: "Email harus di isi" })
    readonly email: string;

    @IsString({ message: "Password harus berupa teks" })
    @IsNotEmpty({ message: "Password harus di isi" })
    readonly password: string;

    @IsString({ message: "No HP harus berupa teks" })
    @IsNotEmpty({ message: "No HP harus di isi" })
    readonly phone: string;

    @IsString({ message: "Alamat harus berupa teks" })
    @IsNotEmpty({ message: "Alamat harus di isi" })
    readonly alamat: string;
}