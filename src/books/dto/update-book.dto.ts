
import {
    IsBoolean,
    IsInt,
    IsNumber,
    IsOptional,
    IsString,
    IsUUID,
    MaxLength,
    Min,
} from "class-validator";

export class UpdateBookDto {
    @IsOptional()
    @IsString({ message: "Judul buku harus berupa teks" })
    @MaxLength(30, { message: "Judul buku maksimal 30 karakter" })
    readonly title?: string;

    @IsOptional()
    @IsString({ message: "ISBN harus berupa teks" })
    @MaxLength(45, { message: "ISBN maksimal 45 karakter" })
    readonly isbn?: string;

    @IsOptional()
    @IsInt({ message: "Tahun terbit harus berupa bilangan bulat" })
    readonly publishedYear?: number;

    @IsOptional()
    @IsBoolean({ message: "Status ketersediaan harus berupa boolean" })
    readonly isAvailable?: boolean;

    @IsOptional()
    @IsNumber({}, { message: "Harga buku harus berupa angka" })
    @Min(0, { message: "Harga buku tidak boleh kurang dari 0" })
    readonly price?: number;

    @IsOptional()
    @IsInt({ message: "Stok buku harus berupa bilangan bulat" })
    @Min(0, { message: "Stok buku tidak boleh kurang dari 0" })
    readonly stock?: number;

    @IsOptional()
    @IsUUID('4', { message: "ID kategori harus berupa UUID v4 yang valid" })
    readonly categoryId?: string;

    @IsOptional()
    @IsUUID('4', { message: "ID penerbit harus berupa UUID v4 yang valid" })
    readonly publisherId?: string;
}
