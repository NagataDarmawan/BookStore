
import {
    IsBoolean,
    IsInt,
    IsNotEmpty,
    IsNumber,
    IsString,
    IsUUID,
    MaxLength,
    Min,
} from "class-validator";

export class CreateBookDto {
    @IsNotEmpty({ message: "Judul buku harus di isi" })
    @IsString({ message: "Judul buku harus berupa teks" })
    @MaxLength(30, { message: "Judul buku maksimal 30 karakter" })
    readonly title: string;

    @IsNotEmpty({ message: "ISBN harus di isi" })
    @IsString({ message: "ISBN harus berupa teks" })
    @MaxLength(45, { message: "ISBN maksimal 45 karakter" })
    readonly isbn: string;

    @IsNotEmpty({ message: "Tahun terbit harus di isi" })
    @IsInt({ message: "Tahun terbit harus berupa bilangan bulat" })
    readonly publishedYear: number;

    @IsNotEmpty({ message: "Status ketersediaan harus di isi" })
    @IsBoolean({ message: "Status ketersediaan harus berupa boolean" })
    readonly isAvailable: boolean;

    @IsNotEmpty({ message: "Harga buku harus di isi" })
    @IsNumber({}, { message: "Harga buku harus berupa angka" })
    @Min(0, { message: "Harga buku tidak boleh kurang dari 0" })
    readonly price: number;

    @IsNotEmpty({ message: "Stok buku harus di isi" })
    @IsInt({ message: "Stok buku harus berupa bilangan bulat" })
    @Min(0, { message: "Stok buku tidak boleh kurang dari 0" })
    readonly stock: number;

    @IsNotEmpty({ message: "ID kategori harus di isi" })
    @IsUUID('4', { message: "ID kategori harus berupa UUID v4 yang valid" })
    readonly categoryId: string;

    @IsNotEmpty({ message: "ID penerbit harus di isi" })
    @IsUUID('4', { message: "ID penerbit harus berupa UUID v4 yang valid" })
    readonly publisherId: string;
}
