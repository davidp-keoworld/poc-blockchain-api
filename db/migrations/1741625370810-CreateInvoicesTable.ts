import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateInvoicesTable1741625370810 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'invoices',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
          },
          {
            name: 'supplierAccountId',
            type: 'uuid',
          },
          {
            name: 'assetId',
            type: 'integer',
          },
          {
            name: 'buyerId',
            type: 'uuid',
          },
          {
            name: 'supplierId',
            type: 'uuid',
          },
          {
            name: 'buyerName',
            type: 'varchar',
          },
          {
            name: 'status',
            type: 'varchar',
          },
          {
            name: 'amount',
            type: 'float',
          },
        ],
        foreignKeys: [
          {
            columnNames: ['supplierAccountId'],
            referencedTableName: 'accounts',
            referencedColumnNames: ['id'],
          },
        ],
      }),
      true,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('invoices');
  }
}
