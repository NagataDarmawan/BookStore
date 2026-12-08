import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RolesService } from "./roles.service.js";
import { RolesController } from "./roles.controller.js";
import { Role } from "./entities/role.entity.js";
import { UserRole } from "./entities/user-role.entity.js";

@Module({
    imports: [TypeOrmModule.forFeature([Role, UserRole])],
    controllers: [RolesController],
    providers: [RolesService],
    exports: [RolesService],
})
export class RolesModule {}