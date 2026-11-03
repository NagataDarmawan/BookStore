
import {
    IsNotEmpty,
    IsUUID,
} from "class-validator";

export class CreateBookAuthorDto {
    @IsNotEmpty({ message: "ID buku harus di isi" })
    @IsUUID('4', { message: "ID buku harus berupa UUID v4 yang valid" })
    readonly bookId: string;

    @IsNotEmpty({ message: "ID penulis harus di isi" })
    @IsUUID('4', { message: "ID penulis harus berupa UUID v4 yang valid" })
    readonly authorId: string;
}
