# NestJS 企业级模板

基于 NestJS + TypeScript 的企业级后端模板，集成 Prisma ORM、PostgreSQL、Redis，内置 JWT 认证、RBAC 权限模型，支持 Swagger 文档与 Docker Compose 一键部署，开箱即用。

## 快速开始

### 方式一：Docker 一键运行（推荐）

启动所有服务（NestJS + PostgreSQL + Redis）：

```bash
docker compose up -d --build
```

### 方式二：本地开发

1. **启动依赖服务**（仅 PostgreSQL 和 Redis）：

```bash
docker compose up -d postgres redis
```

2. **安装依赖**：

```bash
npm install
```

3. **生成 Prisma 客户端**：

```bash
npx prisma generate
```

4. **执行数据库迁移**：

```bash
npx prisma migrate dev
```

5. **填充种子数据**（创建默认管理员）：

```bash
npm run seed
```

6. **启动开发服务**：

```bash
npm run start:dev
```

## 访问文档

启动成功后，打开浏览器访问 Swagger 文档：

```
http://localhost:3000/docs
```

## 登录测试

使用默认管理员账号登录：

- **接口**：`POST /auth/login`
- **请求体**：

```json
{
  "username": "admin",
  "password": "admin123"
}
```

登录成功后会返回 JWT token，后续请求需在 `Authorization` 头中携带。

## 项目结构（简述）

```
├── src/
│   ├── auth/          # 认证模块（JWT）
│   ├── user/          # 用户模块
│   ├── role/          # 角色模块（RBAC）
│   ├── prisma/        # Prisma 服务
│   └── ...
├── prisma/
│   ├── schema.prisma  # 数据模型
│   └── seed.ts        # 种子数据
├── docker-compose.yml
└── ...
```

## 环境变量

复制 `.env.example` 为 `.env` 并根据需要修改：

```bash
cp .env.example .env
```

主要变量：

| 变量名              | 说明           | 默认值                     |
| ------------------- | -------------- | -------------------------- |
| DATABASE_URL        | PostgreSQL 连接 | postgresql://...           |
| REDIS_HOST          | Redis 主机      | localhost                  |
| REDIS_PORT          | Redis 端口      | 6379                       |
| JWT_SECRET          | JWT 密钥        | （请修改为随机字符串）     |
| JWT_EXPIRES_IN      | Token 有效期    | 7d                         |

## 常用命令

| 命令                               | 说明                     |
| ---------------------------------- | ------------------------ |
| `npm run start:dev`                | 开发模式（热重载）       |
| `npm run build`                    | 构建生产包               |
| `npm run start:prod`               | 运行生产包               |
| `npx prisma studio`                | 打开数据库可视化界面     |
| `npx prisma migrate dev --name xxx`| 创建并执行迁移           |
| `docker compose down -v`           | 停止并删除所有容器和数据 |

## 许可证

MIT
```