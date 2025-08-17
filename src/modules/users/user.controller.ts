/*
https://docs.nestjs.com/controllers#controllers
*/

import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { UserCreateDto } from './user-create.dto';
import { ApiTags } from '@nestjs/swagger';
import { UserResponseDto } from './user-response-dto.dto';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async createUser(@Body() dto: UserCreateDto): Promise<UserResponseDto> {
    const user = await this.userService.createUser(dto);
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  @Get()
  findAllUsers(): Promise<UserResponseDto[]> {
    return this.userService
      .findAllUsers()
      .then((users) =>
        users.map(
          ({ password, ...userWithoutPassword }) => userWithoutPassword,
        ),
      );
  }

  @Get(':id')
  findUserById(@Param('id') id: string): Promise<UserResponseDto | null> {
    return this.userService.findUserById(id).then((user) => {
      if (!user) return null;
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });
  }
}
