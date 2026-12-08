import {
    ConflictException,
    Injectable,
    NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { UpdateUserDto } from "./dto/update-user.dto.js";
import { User } from "./entities/user.entity.js";

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
    ) {}

    async create(createUserDto: CreateUserDto) {
        const existingUser = await this.usersRepository.findOne({
            where: { email: createUserDto.email },
        });
        if (existingUser) {
            throw new ConflictException(
                `Email '${createUserDto.email}' sudah terdaftar`,
            );
        }

        const user = this.usersRepository.create({
            ...createUserDto,
            phone: String(createUserDto.phone),
        });
        const savedUser = await this.usersRepository.save(user);

        return {
            message: "User berhasil dibuat",
            data: savedUser,
        };
    }

    async findAll() {
        const users = await this.usersRepository.find();
        return {
            message: "Berhasil mengambil semua data user",
            data: users,
        };
    }

    async findOne(id: string) {
        const user = await this.usersRepository.findOne({
            where: { id },
        });
        if (!user) {
            throw new NotFoundException(`User dengan ID ${id} tidak ditemukan`);
        }

        return {
            message: "Berhasil mengambil detail user",
            data: user,
        };
    }

    async update(id: string, updateUserDto: UpdateUserDto) {
        const user = await this.usersRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException(`User dengan ID ${id} tidak ditemukan`);
        }

        Object.assign(user, {
            ...updateUserDto,
            ...(updateUserDto.phone !== undefined && {
                phone: String(updateUserDto.phone),
            }),
        });
        const updatedUser = await this.usersRepository.save(user);

        return {
            message: "User berhasil diperbarui",
            data: updatedUser,
        };
    }

    async remove(id: string) {
        const user = await this.usersRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException(`User dengan ID ${id} tidak ditemukan`);
        }

        await this.usersRepository.softRemove(user);
    }
}