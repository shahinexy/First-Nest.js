import { HttpException, HttpStatus, Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    console.log('logger triggered');
    throw new HttpException('Forbidden', HttpStatus.FORBIDDEN);
    next();
  }
}
