import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class loginDto {
    @IsEmail({}, { message: "Format email tidak valid" })
    @IsNotEmpty({ message: "Email harus di isi" })
    readonly email: string;

    @IsString({ message: "Password harus berupa teks" })
    @IsNotEmpty({ message: "Password harus di isi" })
    readonly password: string;
}