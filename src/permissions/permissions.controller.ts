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
import { PermissionsService } from "./permissions.service.js";
import { CreatePermissionDto } from "./dto/create-permission.dto.js";
import { UpdatePermissionDto } from "./dto/update-permission.dto.js";
import { CreateRolePermissionDto } from "./dto/create-role-permission.dto.js";

@Controller("permissions")
export class PermissionsController {
    constructor(private readonly permissionsService: PermissionsService) {}

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() createPermissionDto: CreatePermissionDto) {
        return this.permissionsService.create(createPermissionDto);
    }

    @Get()
    findAll() {
        return this.permissionsService.findAll();
    }

    @Get(":id")
    findOne(@Param("id", new ParseUUIDPipe({ version: "4" })) id: string) {
        return this.permissionsService.findOne(id);
    }

    @Patch(":id")
    update(
        @Param("id", new ParseUUIDPipe({ version: "4" })) id: string,
        @Body() updatePermissionDto: UpdatePermissionDto,
    ) {
        return this.permissionsService.update(id, updatePermissionDto);
    }

    @Delete(":id")
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param("id", new ParseUUIDPipe({ version: "4" })) id: string) {
        return this.permissionsService.remove(id);
    }

    @Post("assign")
    @HttpCode(HttpStatus.CREATED)
    assignPermissionToRole(@Body() dto: CreateRolePermissionDto) {
        return this.permissionsService.assignPermissionToRole(dto);
    }

    @Delete("assign/:roleId/:permissionId")
    @HttpCode(HttpStatus.NO_CONTENT)
    removePermissionFromRole(
        @Param("roleId", new ParseUUIDPipe({ version: "4" })) roleId: string,
        @Param("permissionId", new ParseUUIDPipe({ version: "4" }))
        permissionId: string,
    ) {
        return this.permissionsService.removePermissionFromRole(
            roleId,
            permissionId,
        );
    }
}