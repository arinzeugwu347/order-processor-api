import { Inject, Injectable } from '@nestjs/common';
import { DRIZZLE } from './database/database.constants';

@Injectable()
export class AppService {
  constructor(@Inject(DRIZZLE) private readonly db: any) {}

  getHello(): string {
    console.log('DB Connected:', !!this.db);
    return 'Hello World!';
  }
}