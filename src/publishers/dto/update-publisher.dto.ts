
import {
    IsOptional,
    IsString,
    MaxLength,
} from "class-validator";

export class UpdatePublisherDto {
    @IsOptional()
    @IsString({ message: "Nama penerbit harus berupa teks" })
    @MaxLength(150, { message: "Nama penerbit maksimal 150 karakter" })
    readonly name?: string;
}
