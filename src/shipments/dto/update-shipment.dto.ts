
import {
    IsOptional,
    IsString,
    IsUUID,
    MaxLength,
} from "class-validator";

export class UpdateShipmentDto {
    @IsOptional()
    @IsUUID('4', { message: "ID pesanan harus berupa UUID v4 yang valid" })
    readonly orderId?: string;

    @IsOptional()
    @IsString({ message: "Nama kurir harus berupa teks" })
    @MaxLength(100, { message: "Nama kurir maksimal 100 karakter" })
    readonly courier?: string;

    @IsOptional()
    @IsString({ message: "Nomor resi harus berupa teks" })
    @MaxLength(100, { message: "Nomor resi maksimal 100 karakter" })
    readonly trackingNumber?: string;

    @IsOptional()
    @IsString({ message: "Status pengiriman harus berupa teks" })
    @MaxLength(30, { message: "Status pengiriman maksimal 30 karakter" })
    readonly status?: string;
}
