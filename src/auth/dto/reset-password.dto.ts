import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class ResetPasswordDto {
    @IsEmail({}, { message: "Format email tidak valid" })
    @IsNotEmpty({ message: "Email harus di isi" })
    readonly email: string;

    @IsString({ message: "Password baru harus berupa teks" })
    @IsNotEmpty({ message: "Password baru harus di isi" })
    @MinLength(6, { message: "Minimal 6 karakter" })
    readonly newPassword: string;
}