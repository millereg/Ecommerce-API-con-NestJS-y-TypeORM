/*
https://docs.nestjs.com/providers#services
*/

import { Injectable } from '@nestjs/common';
import { UserCreateDto } from './user-create.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async createUser(dto: UserCreateDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = this.userRepository.create({
      ...dto,
      password: hashedPassword,
    });
    return this.userRepository.save(user);
  }

  findAllUsers() {
    return this.userRepository.find();
  }

  findUserById(id: string) {
    return this.userRepository.findOne({ where: { id: Number(id) } });
  }

  //   updateUser(id: string, dto: UserUpdateDto) {
  //     // Lógica para actualizar un usuario
  //   }

  //   deleteUser(id: string) {
  //     // Lógica para eliminar un usuario
  //   }
}
