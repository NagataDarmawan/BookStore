
import {
    IsInt,
    IsNumber,
    IsOptional,
    IsUUID,
    Min,
} from "class-validator";

export class UpdateOrderItemDto {
    @IsOptional()
    @IsUUID('4', { message: "ID pesanan harus berupa UUID v4 yang valid" })
    readonly orderId?: string;

    @IsOptional()
    @IsUUID('4', { message: "ID buku harus berupa UUID v4 yang valid" })
    readonly bookId?: string;

    @IsOptional()
    @IsInt({ message: "Jumlah buku harus berupa bilangan bulat" })
    @Min(1, { message: "Jumlah buku minimal 1" })
    readonly quantity?: number;

    @IsOptional()
    @IsNumber({}, { message: "Harga buku harus berupa angka" })
    @Min(0, { message: "Harga buku tidak boleh kurang dari 0" })
    readonly price?: number;

    @IsOptional()
    @IsNumber({}, { message: "Subtotal harus berupa angka" })
    @Min(0, { message: "Subtotal tidak boleh kurang dari 0" })
    readonly subtotal?: number;
}
