import { Injectable } from '@nestjs/common';
import { Role, User } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

export type PublicUser = Omit<User, 'passwordHash'>;

const PUBLIC_USER_SELECT = {
  id: true,
  nom: true,
  prenom: true,
  email: true,
  role: true,
  createdAt: true,
  updatedAt: true,
} as const;

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<User | null> {
    return await this.prisma.user.findUnique({
      where: { email },
    });
  }

  async findById(id: string): Promise<PublicUser | null> {
    return await this.prisma.user.findUnique({
      where: { id },
      select: PUBLIC_USER_SELECT,
    });
  }

  async findAll(role?: Role): Promise<PublicUser[]> {
    return await this.prisma.user.findMany({
      where: role ? { role } : undefined,
      select: PUBLIC_USER_SELECT,
      orderBy: { createdAt: 'desc' },
    });
  }
}
