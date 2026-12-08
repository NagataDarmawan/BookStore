import { Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import type { Relation } from "typeorm";
import type { Role } from "../../roles/entities/role.entity.js";
import type { Permission } from "./permission.entity.js";

@Entity("role_permissions")
export class RolePermission {
    @PrimaryColumn({ type: "uuid", name: "role_id" })
    role_id: string;

    @PrimaryColumn({ type: "uuid", name: "permission_id" })
    permission_id: string;

    @ManyToOne("Role", "rolePermissions", { onDelete: "CASCADE" })
    @JoinColumn({ name: "role_id" })
    role: Relation<Role>;

    @ManyToOne("Permission", "rolePermissions", { onDelete: "CASCADE" })
    @JoinColumn({ name: "permission_id" })
    permission: Relation<Permission>;
}