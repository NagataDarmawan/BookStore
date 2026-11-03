
import {
    IsNotEmpty,
    IsOptional,
    IsString,
    IsUUID,
    MaxLength,
} from "class-validator";

export class CreateShipmentDto {
    @IsNotEmpty({ message: "ID pesanan harus di isi" })
    @IsUUID('4', { message: "ID pesanan harus berupa UUID v4 yang valid" })
    readonly orderId: string;

    @IsNotEmpty({ message: "Nama kurir harus di isi" })
    @IsString({ message: "Nama kurir harus berupa teks" })
    @MaxLength(100, { message: "Nama kurir maksimal 100 karakter" })
    readonly courier: string;

    @IsOptional()
    @IsString({ message: "Nomor resi harus berupa teks" })
    @MaxLength(100, { message: "Nomor resi maksimal 100 karakter" })
    readonly trackingNumber?: string;

    @IsNotEmpty({ message: "Status pengiriman harus di isi" })
    @IsString({ message: "Status pengiriman harus berupa teks" })
    @MaxLength(30, { message: "Status pengiriman maksimal 30 karakter" })
    readonly status: string;
}
