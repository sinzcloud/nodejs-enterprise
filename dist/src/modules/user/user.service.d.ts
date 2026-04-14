import { PrismaService } from "../../database/prisma.service";
export declare class UserService {
    private prisma;
    constructor(prisma: PrismaService);
    listUsers(): Promise<{
        id: string;
        createdAt: Date;
        username: string;
    }[]>;
}
