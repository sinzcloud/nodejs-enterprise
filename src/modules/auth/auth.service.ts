import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { PrismaService } from "../../database/prisma.service";

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwtService: JwtService) {}

  async login(username: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { username },
      include: {
        roles: { include: { role: true } }
      }
    });

    if (!user) throw new UnauthorizedException("User not found");

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new UnauthorizedException("Password incorrect");

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      username: user.username
    });

    return { accessToken };
  }
}
