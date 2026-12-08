import { IsNotEmpty, IsUUID } from "class-validator";

export class CreateUserRoleDto {
    @IsNotEmpty({ message: "User ID harus di isi" })
    @IsUUID("4", { message: "User ID harus berupa UUID v4 yang valid" })
    readonly user_id: string;

    @IsNotEmpty({ message: "Role ID harus di isi" })
    @IsUUID("4", { message: "Role ID harus berupa UUID v4 yang valid" })
    readonly role_id: string;
}