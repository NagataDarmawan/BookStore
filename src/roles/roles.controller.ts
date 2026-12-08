import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    HttpStatus,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
} from "@nestjs/common";
import { RolesService } from "./roles.service.js";
import { CreateRoleDto } from "./dto/create-role.dto.js";
import { UpdateRoleDto } from "./dto/update-role.dto.js";
import { CreateUserRoleDto } from "./dto/create-user-role.dto.js";

@Controller("roles")
export class RolesController {
    constructor(private readonly rolesService: RolesService) {}

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() createRoleDto: CreateRoleDto) {
        return this.rolesService.create(createRoleDto);
    }

    @Get()
    findAll() {
        return this.rolesService.findAll();
    }

    @Get(":id")
    findOne(@Param("id", new ParseUUIDPipe({ version: "4" })) id: string) {
        return this.rolesService.findOne(id);
    }

    @Patch(":id")
    update(
        @Param("id", new ParseUUIDPipe({ version: "4" })) id: string,
        @Body() updateRoleDto: UpdateRoleDto,
    ) {
        return this.rolesService.update(id, updateRoleDto);
    }

    @Delete(":id")
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param("id", new ParseUUIDPipe({ version: "4" })) id: string) {
        return this.rolesService.remove(id);
    }

    @Post("assign")
    @HttpCode(HttpStatus.CREATED)
    assignRoleToUser(@Body() dto: CreateUserRoleDto) {
        return this.rolesService.assignRoleToUser(dto);
    }

    @Delete("assign/:userId/:roleId")
    @HttpCode(HttpStatus.NO_CONTENT)
    removeRoleFromUser(
        @Param("userId", new ParseUUIDPipe({ version: "4" })) userId: string,
        @Param("roleId", new ParseUUIDPipe({ version: "4" })) roleId: string,
    ) {
        return this.rolesService.removeRoleFromUser(userId, roleId);
    }
}