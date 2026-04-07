import { IsInt, IsNumber, IsString, Min } from 'class-validator';

export class CreateOrderDto {
  @IsInt()
  userId: number;

  @IsString()
  productName: string;

  @IsInt()
  @Min(1)
  quantity: number;

  @IsNumber()
  price: number;
}