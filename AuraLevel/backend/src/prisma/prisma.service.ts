import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { join } from 'path';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  constructor() {
    const dbPath = join(__dirname, '..', '..', 'dev.db');
    super({
      adapter: new PrismaBetterSqlite3({
        url: `file:${dbPath}`,
      }),
    });
    this.logger.log(`Using SQLite database at: ${dbPath}`);
  }

  async onModuleInit() {
    this.logger.log('Connecting to database…');
    await this.$connect();
    this.logger.log('Database connected');
  }

  async onModuleDestroy() {
    this.logger.log('Disconnecting from database…');
    await this.$disconnect();
  }
}

