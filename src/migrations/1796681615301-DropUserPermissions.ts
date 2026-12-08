import { MigrationInterface, QueryRunner } from "typeorm";

export class DropUserPermissions1733610000000 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS "user_permissions"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "user_permissions" (
                "user_id" uuid NOT NULL,
                "permission_id" uuid NOT NULL,
                CONSTRAINT "PK_user_permissions" PRIMARY KEY ("user_id", "permission_id")
            )
        `);
    }
}