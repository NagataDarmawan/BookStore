
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

// IMPORT ENTITY DAN DTO
import { Category } from './entities/category.entity.js';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';

@Injectable()
export class CategoriesService {
    constructor(
        @InjectRepository(Category)
        private readonly categoryRepository: Repository<Category>,
    ) { }

    // 1. CREATE
    async create(dto: CreateCategoryDto): Promise<Category> {
        const newCategory = this.categoryRepository.create(dto);
        return await this.categoryRepository.save(newCategory);
    }

    // 2. READ ALL
    async findAll(): Promise<Category[]> {
        return await this.categoryRepository.find({
            order: { createdAt: 'DESC' },
        });
    }

    // 3. READ ONE
    async findOne(id: string): Promise<Category> {
        const category = await this.categoryRepository.findOneBy({ id });

        if (!category) {
            throw new NotFoundException(
                `Kategori dengan ID #${id} tidak ditemukan.`,
            );
        }

        return category;
    }

    // 4. UPDATE
    async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
        const category = await this.findOne(id);
        const updatedCategory = this.categoryRepository.merge(category, dto);
        return await this.categoryRepository.save(updatedCategory);
    }

    // 5. SOFT DELETE
    async remove(id: string): Promise<{ message: string; deletedId: string }> {
        await this.findOne(id);
        await this.categoryRepository.softDelete(id);

        return {
            message: `Kategori #${id} berhasil diarsipkan.`,
            deletedId: id,
        };
    }

    // 6. RESTORE
    async restore(id: string): Promise<{ message: string }> {
        await this.categoryRepository.restore(id);

        return {
            message: `Kategori #${id} berhasil dipulihkan.`,
        };
    }
}
