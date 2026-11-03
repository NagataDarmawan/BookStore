
import {
    IsNotEmpty,
    IsNumber,
    IsString,
    IsUUID,
    MaxLength,
    Min,
} from "class-validator";

export class CreatePaymentDto {
    @IsNotEmpty({ message: "ID pesanan harus di isi" })
    @IsUUID('4', { message: "ID pesanan harus berupa UUID v4 yang valid" })
    readonly orderId: string;

    @IsNotEmpty({ message: "Metode pembayaran harus di isi" })
    @IsString({ message: "Metode pembayaran harus berupa teks" })
    @MaxLength(50, { message: "Metode pembayaran maksimal 50 karakter" })
    readonly paymentMethod: string;

    @IsNotEmpty({ message: "Jumlah pembayaran harus di isi" })
    @IsNumber({}, { message: "Jumlah pembayaran harus berupa angka" })
    @Min(0, { message: "Jumlah pembayaran tidak boleh kurang dari 0" })
    readonly amount: number;

    @IsNotEmpty({ message: "Status pembayaran harus di isi" })
    @IsString({ message: "Status pembayaran harus berupa teks" })
    @MaxLength(30, { message: "Status pembayaran maksimal 30 karakter" })
    readonly status: string;
}
