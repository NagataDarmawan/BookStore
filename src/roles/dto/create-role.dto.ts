import {
    IsNotEmpty,
    IsOptional,
    IsString,
    MaxLength,
} from "class-validator";

export class CreateRoleDto {
    @IsNotEmpty({ message: "Nama role harus di isi" })
    @IsString({ message: "Nama role harus berupa teks" })
    @MaxLength(65, { message: "Nama role maksimal 65 karakter" })
    readonly name: string;

    @IsOptional()
    @IsString({ message: "Deskripsi role harus berupa teks" })
    readonly description?: string | null;
}