import { IsNotEmpty, IsUUID } from "class-validator";

export class CreateRolePermissionDto {
    @IsNotEmpty({ message: "Role ID harus di isi" })
    @IsUUID("4", { message: "Role ID harus berupa UUID v4 yang valid" })
    readonly role_id: string;

    @IsNotEmpty({ message: "Permission ID harus di isi" })
    @IsUUID("4", { message: "Permission ID harus berupa UUID v4 yang valid" })
    readonly permission_id: string;
}