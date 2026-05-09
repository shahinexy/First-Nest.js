import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  ValidationPipe,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderService } from './order.service';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get()
  findAll(@Query('key') key: string): string {
    return this.orderService.getAll(key);
  }

  @Get(':id')
  findOne(@Param('id') id: string): string {
    return `Order Id: ${id}`;
  }

  @Post()
  create(@Body(new ValidationPipe()) createOrderDto: CreateOrderDto) {
    return this.orderService.create(createOrderDto);
  }
}
