import {
    ConflictException,
    Injectable,
    NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Role } from "./entities/role.entity.js";
import { UserRole } from "./entities/user-role.entity.js";
import { CreateRoleDto } from "./dto/create-role.dto.js";
import { UpdateRoleDto } from "./dto/update-role.dto.js";
import { CreateUserRoleDto } from "./dto/create-user-role.dto.js";

@Injectable()
export class RolesService {
    constructor(
        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
        @InjectRepository(UserRole)
        private readonly userRoleRepository: Repository<UserRole>,
    ) {}

    async create(createRoleDto: CreateRoleDto) {
        const existingRole = await this.roleRepository.findOne({
            where: { name: createRoleDto.name },
        });
        if (existingRole) {
            throw new ConflictException(`Role '${createRoleDto.name}' sudah terdaftar`);
        }

        const role = this.roleRepository.create(createRoleDto);
        const savedRole = await this.roleRepository.save(role);

        return {
            message: "Role berhasil dibuat",
            data: savedRole,
        };
    }

    async findAll() {
        const roles = await this.roleRepository.find({
            order: { createdAt: "DESC" },
        });

        return {
            message: "Berhasil mengambil semua data role",
            data: roles,
        };
    }

    async findOne(id: string) {
        const role = await this.roleRepository.findOne({
            where: { id },
            relations: { userRoles: true },
        });
        if (!role) {
            throw new NotFoundException(`Role dengan ID ${id} tidak ditemukan`);
        }

        return {
            message: "Berhasil mengambil detail role",
            data: role,
        };
    }

    async update(id: string, updateRoleDto: UpdateRoleDto) {
        const role = await this.roleRepository.findOne({ where: { id } });
        if (!role) {
            throw new NotFoundException(`Role dengan ID ${id} tidak ditemukan`);
        }

        if (updateRoleDto.name && updateRoleDto.name !== role.name) {
            const duplicate = await this.roleRepository.findOne({
                where: { name: updateRoleDto.name },
            });
            if (duplicate) {
                throw new ConflictException(`Role '${updateRoleDto.name}' sudah terdaftar`);
            }
        }

        const merged = this.roleRepository.merge(role, updateRoleDto);
        const updatedRole = await this.roleRepository.save(merged);

        return {
            message: "Role berhasil diperbarui",
            data: updatedRole,
        };
    }

    async remove(id: string) {
        const role = await this.roleRepository.findOne({ where: { id } });
        if (!role) {
            throw new NotFoundException(`Role dengan ID ${id} tidak ditemukan`);
        }

        await this.roleRepository.softDelete(id);
    }

    async assignRoleToUser(dto: CreateUserRoleDto) {
        const exists = await this.userRoleRepository.findOne({
            where: { user_id: dto.user_id, role_id: dto.role_id },
        });
        if (exists) {
            throw new ConflictException("User sudah memiliki role tersebut");
        }

        const userRole = this.userRoleRepository.create(dto);
        const saved = await this.userRoleRepository.save(userRole);

        return {
            message: "Role berhasil ditambahkan ke user",
            data: saved,
        };
    }

    async removeRoleFromUser(userId: string, roleId: string) {
        const result = await this.userRoleRepository.delete({
            user_id: userId,
            role_id: roleId,
        });
        if (!result.affected) {
            throw new NotFoundException("Relasi user dan role tidak ditemukan");
        }
    }
}