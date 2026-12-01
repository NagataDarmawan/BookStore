import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';

export class CheckoutOrderItemDto {
  @IsNotEmpty({ message: 'ID buku harus diisi' })
  @IsUUID('4', { message: 'ID buku harus berupa UUID v4 yang valid' })
  readonly bookId: string;

  @IsNotEmpty({ message: 'Jumlah buku harus diisi' })
  @IsInt({ message: 'Jumlah buku harus berupa bilangan bulat' })
  @Min(1, { message: 'Jumlah buku minimal 1' })
  readonly quantity: number;
}

export class CreateOrderDto {
  @IsNotEmpty({ message: 'ID Customer harus diisi' })
  @IsUUID('4', { message: 'ID Customer harus berupa UUID v4 yang valid' })
  readonly customerId: string;

  @IsOptional()
  @IsString({ message: 'Metode pembayaran harus berupa teks' })
  @MaxLength(50, { message: 'Metode pembayaran maksimal 50 karakter' })
  readonly paymentMethod?: string;

  @IsArray({ message: 'Items pesanan harus berupa array' })
  @ArrayMinSize(1, { message: 'Minimal harus membeli 1 buku' })
  @ValidateNested({ each: true })
  @Type(() => CheckoutOrderItemDto)
  readonly items: CheckoutOrderItemDto[];
}