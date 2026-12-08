import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from "typeorm";
import type { Relation } from "typeorm";
import type { UserRole } from "./user-role.entity.js";
import type { RolePermission } from "../../permissions/entities/role-permission.entity.js";

@Entity("roles")
export class Role {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ type: "varchar", length: 65, unique: true })
    name: string;

    @Column({ type: "text", nullable: true })
    description?: string | null;

    @CreateDateColumn({ name: "created_at", type: "timestamp" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamp" })
    updatedAt: Date;

    @DeleteDateColumn({ name: "deleted_at", type: "timestamp", nullable: true })
    deletedAt?: Date | null;

    @OneToMany("UserRole", "role")
    userRoles: Relation<UserRole[]>;

    @OneToMany("RolePermission", "role")
    rolePermissions: Relation<RolePermission[]>;
}