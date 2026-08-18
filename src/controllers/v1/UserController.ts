import { BadRequestError, InternalServerError } from "./../../errors/customError";
import { Controller, Post, SuccessResponse, Route, Response, Body, Delete, Get } from "tsoa";
import { UserService } from "../../services/userService";
// import { IUser } from "../../config/interfaces";
import { DatabaseService } from "../../services/databaseService";
import { User } from "@prisma/client";

@Route("api/v1/user")
export class UserController extends Controller {
  private userService: UserService;

  constructor() {
    super();
    this.userService = new UserService(new DatabaseService());
  }

  /*
   *The decorators @SucessResponse and @Response are part of the TSOA framework which generates your Swagger documentation.
   * Head to http://localhost:3000/docs to view the status code and description for better understanding
   */
  @Post("/create")
  @SuccessResponse(201, "User created successfully")
  @Response<BadRequestError>(400, "Bad Request")
  @Response<InternalServerError>(500, "Internal Server Error")
  public async createUser(@Body() body: User) {
    return await this.userService.createUser(body);
  }

  @Post("/update/{id}")
  @SuccessResponse(201, "User updated successfully")
  @Response<BadRequestError>(400, "Bad Request")
  @Response<InternalServerError>(500, "Internal Server Error")
  public async updateUser(id: number, @Body() body: User) {
    return await this.userService.updateUser(id, body);
  }

  @Delete("/{id}")
  @SuccessResponse(201, "User updated successfully")
  @Response<BadRequestError>(400, "Bad Request")
  @Response<InternalServerError>(500, "Internal Server Error")
  public async deleteUser(id: number) {
    return await this.userService.deleteUser(id);
  }

  @Get("/{id}")
  @SuccessResponse(201, "User updated successfully")
  @Response<BadRequestError>(400, "Bad Request")
  @Response<InternalServerError>(500, "Internal Server Error")
  public async getUser(id: number) {
    return await this.userService.getUser(id);
  }
}
