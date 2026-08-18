import { BadRequestError, InternalServerError } from "./../../errors/customError";
import { Controller, Post, SuccessResponse, Route, Response, Body, Query, Get } from "tsoa";
import { PreferencesService } from "../../services/preferencesService";
import { DatabaseService } from "../../services/databaseService";

// import { IUser, IPreferredAnime } from "../../config/interfaces";
import { AnimeEnum, User, PreferredAnime } from "@prisma/client";
@Route("api/v1/preference")
export class PreferencesController extends Controller {
  private preferencesService: PreferencesService;

  constructor() {
    super();
    this.preferencesService = new PreferencesService(new DatabaseService());
  }

  @Post("/{id}/create")
  @SuccessResponse(201, "User created successfully")
  @Response<BadRequestError>(400, "Bad Request")
  @Response<InternalServerError>(500, "Internal Server Error")
  public async createPreferedAnime(id: number, @Body() body: PreferredAnime) {
    return await this.preferencesService.createPreferedAnime(body);
  }

  @Get("")
  @SuccessResponse(201, "User created successfully")
  @Response<BadRequestError>(400, "Bad Request")
  @Response<InternalServerError>(500, "Internal Server Error")
  public async getUser(@Query() anime_name: AnimeEnum) {
    return await this.preferencesService.getUser(anime_name);
  }
}
