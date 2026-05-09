import { IsEmail, IsEnum, MinLength } from 'class-validator';
export class CreateOrderDto {
  @MinLength(5)
  name!: string;

  @IsEmail()
  email!: string;

  @IsEnum(['ACTIVE', 'INACTIVE'])
  type!: 'ACTIVE' | 'INACTIVE';
}
