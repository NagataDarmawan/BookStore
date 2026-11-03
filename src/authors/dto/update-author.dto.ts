
import {
    IsOptional,
    IsString,
    MaxLength,
} from "class-validator";

export class UpdateAuthorDto {
    @IsOptional()
    @IsString({ message: "Nama penulis harus berupa teks" })
    @MaxLength(150, { message: "Nama penulis maksimal 150 karakter" })
    readonly name?: string;
}
