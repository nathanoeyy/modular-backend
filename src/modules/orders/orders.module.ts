import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrderController } from './orders.controller';
import { UsersModule } from '../users/users.module';
import { ProductsModule } from '../products/products.module';

@Module({
  imports: [UsersModule, ProductsModule], // ambil service yang diexport kedua modul
  controllers: [OrderController],
  providers: [OrdersService],
})
export class OrdersModule {}
