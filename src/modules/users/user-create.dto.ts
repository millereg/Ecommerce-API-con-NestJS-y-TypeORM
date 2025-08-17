import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length, IsOptional } from 'class-validator';

export class UserCreateDto {
  @ApiProperty({ example: 'Juan Pérez', description: 'Nombre del usuario' })
  @IsString()
  @Length(1, 100)
  nombre: string;

  @ApiProperty({
    example: 'juan.perez@example.com',
    description: 'Email del usuario',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'password123',
    description: 'Contraseña del usuario',
  })
  @IsString()
  @Length(6, 100)
  password: string;

  @ApiProperty({
    example: 'admin',
    description: 'Rol del usuario',
  })
  @IsOptional()
  @IsString()
  @Length(1, 20)
  rol?: string; // 'admin' o 'cliente', opcional
}
