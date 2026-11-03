
import {
    IsNumber,
    IsOptional,
    IsString,
    IsUUID,
    MaxLength,
    Min,
} from "class-validator";

export class UpdatePaymentDto {
    @IsOptional()
    @IsUUID('4', { message: "ID pesanan harus berupa UUID v4 yang valid" })
    readonly orderId?: string;

    @IsOptional()
    @IsString({ message: "Metode pembayaran harus berupa teks" })
    @MaxLength(50, { message: "Metode pembayaran maksimal 50 karakter" })
    readonly paymentMethod?: string;

    @IsOptional()
    @IsNumber({}, { message: "Jumlah pembayaran harus berupa angka" })
    @Min(0, { message: "Jumlah pembayaran tidak boleh kurang dari 0" })
    readonly amount?: number;

    @IsOptional()
    @IsString({ message: "Status pembayaran harus berupa teks" })
    @MaxLength(30, { message: "Status pembayaran maksimal 30 karakter" })
    readonly status?: string;
}
