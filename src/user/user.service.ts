import { Injectable } from '@nestjs/common';
import { RegisterUserDto } from 'src/auth/dtos/registeruser.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}
  async createUser(registerUserDetails: RegisterUserDto) {
    try {
      const created = await this.prisma.user.create({
        data: {
          email: registerUserDetails.email,
          password: registerUserDetails.password, // consider hashing before saving
          name: registerUserDetails.name,
        },
      });``
      return created;
    } catch (error: any) {
      // handle unique constraint / other DB errors as needed
      return { error: 'Error creating user', details: error?.message };
    }
  }
}
