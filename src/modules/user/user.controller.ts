import { Controller, Get, UseGuards } from "@nestjs/common";
import { UserService } from "./user.service";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "@nestjs/passport";

@ApiTags("User")
@ApiBearerAuth()
@Controller("users")
export class UserController {
  constructor(private userService: UserService) {}

  @UseGuards(AuthGuard("jwt"))
  @Get()
  async listUsers() {
    return this.userService.listUsers();
  }
}
