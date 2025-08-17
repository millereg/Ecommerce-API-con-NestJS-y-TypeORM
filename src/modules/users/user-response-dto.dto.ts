import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({ example: 1 })
  id: number;
  @ApiProperty({ example: 'Juan Pérez' })
  nombre: string;
  @ApiProperty({ example: 'juan.perez@example.com' })
  email: string;
  @ApiProperty({ example: 'admin' })
  rol: string;
  @ApiProperty({ example: '2023-01-01T00:00:00.000Z' })
  createdAt: Date;
  @ApiProperty({ example: '2023-01-01T00:00:00.000Z' })
  updatedAt: Date;
}
