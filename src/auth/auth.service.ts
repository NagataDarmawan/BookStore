import {
    BadRequestException,
    ConflictException,
    Injectable,
    NotFoundException,
    UnauthorizedException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { User } from "../users/entities/user.entity.js";
import { registerDto } from "./dto/register.dto.js";
import { loginDto } from "./dto/login.dto.js";
import { ForgotPasswordDto } from "./dto/forgot-password.dto.js";
import { ResetPasswordDto } from "./dto/reset-password.dto.js";

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
    ) {}

    private hashPassword(password: string): string {
        const salt = randomBytes(16).toString("hex");
        const hash = scryptSync(password, salt, 64).toString("hex");
        return `${salt}:${hash}`;
    }

    private verifyPassword(plainPassword: string, storedPassword: string): boolean {
        if (!storedPassword.includes(":")) {
            return plainPassword === storedPassword;
        }
        const [salt, key] = storedPassword.split(":");
        const keyBuffer = Buffer.from(key, "hex");
        const derivedKey = scryptSync(plainPassword, salt, 64);
        return keyBuffer.length === derivedKey.length && timingSafeEqual(keyBuffer, derivedKey);
    }

    async register(dto: registerDto) {
        if (dto.password !== dto.confirmPassword) {
            throw new BadRequestException("Password dan konfirmasi password tidak cocok");
        }

        const existingUser = await this.usersRepository.findOne({
            where: { email: dto.email },
            withDeleted: true,
        });
        if (existingUser) {
            throw new ConflictException(`Email '${dto.email}' sudah terdaftar`);
        }

        const user = this.usersRepository.create({
            nama: dto.nama,
            email: dto.email,
            password: this.hashPassword(dto.password),
            phone: dto.phone,
            alamat: dto.alamat,
        });

        const savedUser = await this.usersRepository.save(user);
        const { password, ...result } = savedUser;

        return {
            message: "Registrasi berhasil",
            data: result,
        };
    }

    async login(dto: loginDto) {
        const user = await this.usersRepository.findOne({
            where: { email: dto.email },
            relations: {
                userRoles: {
                    role: {
                        rolePermissions: {
                            permission: true,
                        },
                    },
                },
            },
        });

        if (!user || !this.verifyPassword(dto.password, user.password)) {
            throw new UnauthorizedException("Email atau password salah");
        }

        const roles = user.userRoles?.map((ur) => ur.role?.name).filter(Boolean) ?? [];
        const permissions = [
            ...new Set(
                user.userRoles
                    ?.flatMap((ur) => ur.role?.rolePermissions?.map((rp) => rp.permission?.name) ?? [])
                    .filter(Boolean) ?? [],
            ),
        ];

        const { password, userRoles, ...userData } = user;

        return {
            message: "Berhasil login",
            data: {
                user: userData,
                roles,
                permissions,
            },
        };
    }

    async forgotPassword(dto: ForgotPasswordDto) {
        const user = await this.usersRepository.findOne({
            where: { email: dto.email },
        });
        if (!user) {
            throw new NotFoundException(`User dengan email '${dto.email}' tidak ditemukan`);
        }

        return {
            message: `Permintaan reset password untuk ${dto.email} berhasil diproses`,
        };
    }

    async resetPassword(dto: ResetPasswordDto) {
        const user = await this.usersRepository.findOne({
            where: { email: dto.email },
        });
        if (!user) {
            throw new NotFoundException(`User dengan email '${dto.email}' tidak ditemukan`);
        }

        user.password = this.hashPassword(dto.newPassword);
        await this.usersRepository.save(user);

        return {
            message: "Password berhasil diperbarui",
        };
    }
}