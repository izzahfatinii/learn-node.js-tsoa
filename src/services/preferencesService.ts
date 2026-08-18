import { DatabaseService } from "./databaseService";
// import { IUser, IPreferredAnime } from "../config/interfaces";
import { InternalServerError, BadRequestError } from "../errors/customError";
import { AnimeEnum, User, PreferredAnime } from "@prisma/client";

export class PreferencesService {
  constructor(private databaseService: DatabaseService) {}

  async createPreferedAnime(
    preferredAnime: PreferredAnime,
  ): Promise<{ success: boolean; data?: PreferredAnime; error?: string } | null> {
    try {
      const existingUserPreferredAnime = await this.databaseService.preferredAnime.findFirst({
        where: {
          anime_name: preferredAnime.anime_name,
          user_id: preferredAnime.user_id,
        },
      });

      if (existingUserPreferredAnime) {
        console.log("Row already exists");
        throw new BadRequestError("Row already exists");
      }
      const response = await this.databaseService.preferredAnime.create({
        data: {
          anime_name: preferredAnime.anime_name,
          user_id: preferredAnime.user_id,
        },
      });
      console.log("User preferred anime created successfully");
      return { success: true, data: response };
    } catch (error) {
      if (error instanceof BadRequestError) {
        throw error;
      }
      // whatever error that is not due to request payload may be considered as an Internal Server Error
      if (error && typeof error === "object") {
        throw new InternalServerError(
          "An error occurred while creating the user preferred anime",
          error,
        );
      } else {
        throw new InternalServerError("An internal server error occured", {});
      }
    }
  }

  async getUser(anime_name: AnimeEnum): Promise<{
    success: boolean;
    data?: Array<Pick<User, "username">>;
    error?: string;
  } | null> {
    try {
      const response = await this.databaseService.user.findMany({
        select: {
          username: true,
        },
        where: {
          anime: {
            some: {
              anime_name: anime_name,
            },
          },
        },
      });
      return { success: true, data: response };
    } catch (error) {
      if (error instanceof BadRequestError) {
        throw error;
      }
      // whatever error that is not due to request payload may be considered as an Internal Server Error
      if (error && typeof error === "object") {
        throw new InternalServerError(
          "An error occurred while getting the users based on preferred anime",
          error,
        );
      } else {
        throw new InternalServerError("An internal server error occured", {});
      }
    }
  }
}
