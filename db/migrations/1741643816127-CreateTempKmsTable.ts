import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateTempKmsTable1741643816127 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(new Table({
      name: "temp_kms",
      columns: [
        {
          name: "key",
          type: "varchar",
          isPrimary: true
        },
        {
          name: "value",
          type: "text"
        },
        {
          name: "createdAt",
          type: "timestamp",
          default: "CURRENT_TIMESTAMP"
        },
        {
          name: "updatedAt",
          type: "timestamp",
          default: "CURRENT_TIMESTAMP"
        }
      ]
    }), true);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("temp_kms");
  }

}