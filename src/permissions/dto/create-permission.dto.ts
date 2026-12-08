import {
    IsNotEmpty,
    IsOptional,
    IsString,
    MaxLength,
} from "class-validator";

export class CreatePermissionDto {
    @IsNotEmpty({ message: "Nama permission harus di isi" })
    @IsString({ message: "Nama permission harus berupa teks" })
    @MaxLength(65, { message: "Nama permission maksimal 65 karakter" })
    readonly name: string;

    @IsOptional()
    @IsString({ message: "Deskripsi permission harus berupa teks" })
    readonly description?: string | null;
}