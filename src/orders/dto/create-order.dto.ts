
import {
    IsNotEmpty,
    IsNumber,
    IsString,
    IsUUID,
    MaxLength,
    Min,
} from "class-validator";

export class CreateOrderDto {
    @IsNotEmpty({ message: "ID Customer harus di isi" })
    @IsUUID('4', { message: "ID Customer harus berupa UUID v4 yang valid" })
    readonly customerId: string;

    @IsNotEmpty({ message: "Nomor pesanan harus di isi" })
    @IsString({ message: "Nomor pesanan harus berupa teks" })
    @MaxLength(50, { message: "Nomor pesanan maksimal 50 karakter" })
    readonly orderNumber: string;

    @IsNotEmpty({ message: "Status pesanan harus di isi" })
    @IsString({ message: "Status pesanan harus berupa teks" })
    @MaxLength(30, { message: "Status pesanan maksimal 30 karakter" })
    readonly status: string;

    @IsNotEmpty({ message: "Total pesanan harus di isi" })
    @IsNumber({}, { message: "Total pesanan harus berupa angka" })
    @Min(0, { message: "Total pesanan tidak boleh kurang dari 0" })
    readonly totalAmount: number;
}
