import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class registerDto {
    @IsString({ message: "Nama harus berupa teks" })
    @IsNotEmpty({ message: "Nama harus di isi" })
    @MaxLength(100, { message: "Maksimal 100 karakter" })
    readonly nama: string;

    @IsNotEmpty({ message: "Email harus di isi" })
    @IsEmail({}, { message: "Format email tidak valid" })
    readonly email: string;

    @IsString({ message: "Password harus berupa teks" })
    @IsNotEmpty({ message: "Password harus di isi" })
    @MinLength(6, { message: "Minimal 6 karakter" })
    @MaxLength(50, { message: "Maksimal 50 karakter" })
    readonly password: string;

    @IsString({ message: "Konfirmasi password harus berupa teks" })
    @IsNotEmpty({ message: "Konfirmasi password harus di isi" })
    readonly confirmPassword: string;

    @IsString({ message: "No HP harus berupa teks" })
    @IsNotEmpty({ message: "No HP harus di isi" })
    readonly phone: string;

    @IsString({ message: "Alamat harus berupa teks" })
    @IsNotEmpty({ message: "Alamat harus di isi" })
    readonly alamat: string;
}