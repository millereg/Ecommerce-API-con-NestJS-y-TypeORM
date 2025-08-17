import { AppDataSource } from '../../data-source';
import { UserEntity } from '../modules/users/user.entity';
import * as bcrypt from 'bcrypt';

async function seed() {
  await AppDataSource.initialize();

  const userRepo = AppDataSource.getRepository(UserEntity);

  const password = await bcrypt.hash('Prework012', 10);

  const admin = userRepo.create({
    nombre: 'Admin',
    email: 'admin@test.com',
    password: password,
    rol: 'admin',
  });

  await userRepo.save(admin);

  console.log('Seeder finalizado');
  await AppDataSource.destroy();
}

void seed();
