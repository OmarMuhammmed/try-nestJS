import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './AppService';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('hello-world')
  getHelloWorld(): string {
    return 'Hello World!';
  }

  @Post('test')
  postHelloWorld(@Body('name') name: string): string {
    // return q;
    // res.send(`Welcome, ${name} To project Free lance`);
    return this.appService.postHelloWorld(name);
  }
}
