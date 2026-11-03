
import {
    IsNotEmpty,
    IsString,
    IsUUID,
    MaxLength,
} from "class-validator";

export class CreateCustomerAddressDto {
    @IsNotEmpty({ message: "ID Customer harus di isi" })
    @IsUUID('4', { message: "ID Customer harus berupa UUID v4 yang valid" })
    readonly customerId: string;

    @IsNotEmpty({ message: "Nama penerima harus di isi" })
    @IsString({ message: "Nama penerima harus berupa teks" })
    @MaxLength(150, { message: "Nama penerima maksimal 150 karakter" })
    readonly recipientName: string;

    @IsNotEmpty({ message: "No HP harus di isi" })
    @IsString({ message: "No HP harus berupa teks" })
    @MaxLength(20, { message: "No HP maksimal 20 karakter" })
    readonly phone: string;

    @IsNotEmpty({ message: "Alamat harus di isi" })
    @IsString({ message: "Alamat harus berupa teks" })
    readonly address: string;

    @IsNotEmpty({ message: "Kota harus di isi" })
    @IsString({ message: "Kota harus berupa teks" })
    @MaxLength(100, { message: "Kota maksimal 100 karakter" })
    readonly city: string;

    @IsNotEmpty({ message: "Kode pos harus di isi" })
    @IsString({ message: "Kode pos harus berupa teks" })
    @MaxLength(10, { message: "Kode pos maksimal 10 karakter" })
    readonly postalCode: string;
}
