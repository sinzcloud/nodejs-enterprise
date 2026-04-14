"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new client_1.PrismaClient();
async function main() {
    const adminRole = await prisma.role.upsert({
        where: { name: "admin" },
        update: {},
        create: { name: "admin", description: "Super Admin Role" }
    });
    const p1 = await prisma.permission.upsert({
        where: { code: "USER_READ" },
        update: {},
        create: { code: "USER_READ", description: "Read user list" }
    });
    const p2 = await prisma.permission.upsert({
        where: { code: "USER_CREATE" },
        update: {},
        create: { code: "USER_CREATE", description: "Create user" }
    });
    await prisma.rolePermission.upsert({
        where: {
            roleId_permissionId: { roleId: adminRole.id, permissionId: p1.id }
        },
        update: {},
        create: { roleId: adminRole.id, permissionId: p1.id }
    });
    await prisma.rolePermission.upsert({
        where: {
            roleId_permissionId: { roleId: adminRole.id, permissionId: p2.id }
        },
        update: {},
        create: { roleId: adminRole.id, permissionId: p2.id }
    });
    const passwordHash = await bcrypt.hash("admin123", 10);
    const admin = await prisma.user.upsert({
        where: { username: "admin" },
        update: {},
        create: {
            username: "admin",
            password: passwordHash,
            roles: {
                create: {
                    roleId: adminRole.id
                }
            }
        }
    });
    console.log("Seed done. Admin user:", admin.username);
}
main()
    .catch((e) => console.error(e))
    .finally(async () => await prisma.$disconnect());
//# sourceMappingURL=seed.js.map