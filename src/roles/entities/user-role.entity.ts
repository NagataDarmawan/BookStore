import { Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import type { Relation } from "typeorm";
import type { User } from "../../users/entities/user.entity.js";
import type { Role } from "./role.entity.js";

@Entity("user_roles")
export class UserRole {
    @PrimaryColumn({ type: "uuid", name: "user_id" })
    user_id: string;

    @PrimaryColumn({ type: "uuid", name: "role_id" })
    role_id: string;

    @ManyToOne("User", "userRoles", { onDelete: "CASCADE" })
    @JoinColumn({ name: "user_id" })
    user: Relation<User>;

    @ManyToOne("Role", "userRoles", { onDelete: "CASCADE" })
    @JoinColumn({ name: "role_id" })
    role: Relation<Role>;
}