import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Try NestJS!';
  }
  postHelloWorld(name: string): string {
    return `Welcome, ${name} To project Free lance`;
  }
}
