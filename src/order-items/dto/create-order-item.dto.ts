
import {
    IsInt,
    IsNotEmpty,
    IsNumber,
    IsUUID,
    Min,
} from "class-validator";

export class CreateOrderItemDto {
    @IsNotEmpty({ message: "ID pesanan harus di isi" })
    @IsUUID('4', { message: "ID pesanan harus berupa UUID v4 yang valid" })
    readonly orderId: string;

    @IsNotEmpty({ message: "ID buku harus di isi" })
    @IsUUID('4', { message: "ID buku harus berupa UUID v4 yang valid" })
    readonly bookId: string;

    @IsNotEmpty({ message: "Jumlah buku harus di isi" })
    @IsInt({ message: "Jumlah buku harus berupa bilangan bulat" })
    @Min(1, { message: "Jumlah buku minimal 1" })
    readonly quantity: number;

    @IsNotEmpty({ message: "Harga buku harus di isi" })
    @IsNumber({}, { message: "Harga buku harus berupa angka" })
    @Min(0, { message: "Harga buku tidak boleh kurang dari 0" })
    readonly price: number;

    @IsNotEmpty({ message: "Subtotal harus di isi" })
    @IsNumber({}, { message: "Subtotal harus berupa angka" })
    @Min(0, { message: "Subtotal tidak boleh kurang dari 0" })
    readonly subtotal: number;
}
