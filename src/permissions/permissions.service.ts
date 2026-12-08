import {
    ConflictException,
    Injectable,
    NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Permission } from "./entities/permission.entity.js";
import { RolePermission } from "./entities/role-permission.entity.js";
import { CreatePermissionDto } from "./dto/create-permission.dto.js";
import { UpdatePermissionDto } from "./dto/update-permission.dto.js";
import { CreateRolePermissionDto } from "./dto/create-role-permission.dto.js";

@Injectable()
export class PermissionsService {
    constructor(
        @InjectRepository(Permission)
        private readonly permissionRepository: Repository<Permission>,
        @InjectRepository(RolePermission)
        private readonly rolePermissionRepository: Repository<RolePermission>,
    ) {}

    async create(createPermissionDto: CreatePermissionDto) {
        const existingPermission = await this.permissionRepository.findOne({
            where: { name: createPermissionDto.name },
        });
        if (existingPermission) {
            throw new ConflictException(
                `Permission '${createPermissionDto.name}' sudah terdaftar`,
            );
        }

        const permission = this.permissionRepository.create(createPermissionDto);
        const savedPermission = await this.permissionRepository.save(permission);

        return {
            message: "Permission berhasil dibuat",
            data: savedPermission,
        };
    }

    async findAll() {
        const permissions = await this.permissionRepository.find({
            order: { createdAt: "DESC" },
        });

        return {
            message: "Berhasil mengambil semua data permission",
            data: permissions,
        };
    }

    async findOne(id: string) {
        const permission = await this.permissionRepository.findOne({
            where: { id },
            relations: { rolePermissions: true },
        });
        if (!permission) {
            throw new NotFoundException(
                `Permission dengan ID ${id} tidak ditemukan`,
            );
        }

        return {
            message: "Berhasil mengambil detail permission",
            data: permission,
        };
    }

    async update(id: string, updatePermissionDto: UpdatePermissionDto) {
        const permission = await this.permissionRepository.findOne({
            where: { id },
        });
        if (!permission) {
            throw new NotFoundException(
                `Permission dengan ID ${id} tidak ditemukan`,
            );
        }

        if (
            updatePermissionDto.name &&
            updatePermissionDto.name !== permission.name
        ) {
            const duplicate = await this.permissionRepository.findOne({
                where: { name: updatePermissionDto.name },
            });
            if (duplicate) {
                throw new ConflictException(
                    `Permission '${updatePermissionDto.name}' sudah terdaftar`,
                );
            }
        }

        const merged = this.permissionRepository.merge(
            permission,
            updatePermissionDto,
        );
        const updatedPermission = await this.permissionRepository.save(merged);

        return {
            message: "Permission berhasil diperbarui",
            data: updatedPermission,
        };
    }

    async remove(id: string) {
        const permission = await this.permissionRepository.findOne({
            where: { id },
        });
        if (!permission) {
            throw new NotFoundException(
                `Permission dengan ID ${id} tidak ditemukan`,
            );
        }

        await this.permissionRepository.softDelete(id);
    }

    async assignPermissionToRole(dto: CreateRolePermissionDto) {
        const exists = await this.rolePermissionRepository.findOne({
            where: { role_id: dto.role_id, permission_id: dto.permission_id },
        });
        if (exists) {
            throw new ConflictException("Role sudah memiliki permission tersebut");
        }

        const rolePermission = this.rolePermissionRepository.create(dto);
        const saved = await this.rolePermissionRepository.save(rolePermission);

        return {
            message: "Permission berhasil ditambahkan ke role",
            data: saved,
        };
    }

    async removePermissionFromRole(roleId: string, permissionId: string) {
        const result = await this.rolePermissionRepository.delete({
            role_id: roleId,
            permission_id: permissionId,
        });
        if (!result.affected) {
            throw new NotFoundException(
                "Relasi role dan permission tidak ditemukan",
            );
        }
    }
}