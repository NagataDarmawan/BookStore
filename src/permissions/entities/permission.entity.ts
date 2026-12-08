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
import type { RolePermission } from "./role-permission.entity.js";

@Entity("permissions")
export class Permission {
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

    @OneToMany("RolePermission", "permission")
    rolePermissions: Relation<RolePermission[]>;
}