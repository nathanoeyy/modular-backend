import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
    controllers: [UsersController],
    providers: [UsersService],
    exports: [UsersService], // WAJIB: agar service bisa dipakai modul lain (Orders)
})
export class UsersModule {}