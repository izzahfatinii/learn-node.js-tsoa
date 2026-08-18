import { DatabaseService } from "./databaseService";
// import { IUser } from "../config/interfaces";
import { InternalServerError, BadRequestError } from "../errors/customError";
import { User } from "@prisma/client";

export class UserService {
  constructor(private databaseService: DatabaseService) {}

  async createUser(user: User): Promise<{ success: boolean; data?: User; error?: string } | null> {
    try {
      // checking if there is existing username in our DB
      const existingUser = await this.databaseService.user.findUnique({
        where: {
          username: user.username,
        },
      });

      if (existingUser) {
        console.log("Username already exists");
        throw new BadRequestError("Username already exists");
      }
      const response = await this.databaseService.user.create({
        data: {
          name: user.name,
          username: user.username,
          password: user.password,
        },
      });
      console.log("User created successfully");
      return { success: true, data: response };
    } catch (error) {
      if (error instanceof BadRequestError) {
        throw error;
      }
      // whatever error that is not due to request payload may be considered as an Internal Server Error
      if (error && typeof error === "object") {
        throw new InternalServerError("An error occurred while creating the user", error);
      } else {
        throw new InternalServerError("An internal server error occured", {});
      }
    }
  }

  async updateUser(
    id: number,
    user: User,
  ): Promise<{ success: boolean; data?: User; error?: string } | undefined> {
    try {
      const response = await this.databaseService.user.update({
        where: {
          id: id,
        },
        data: {
          name: user.name,
          username: user.username,
          password: user.password,
        },
      });
      console.log("User updated successfully");
      return { success: true, data: response };
    } catch (error) {
      await this._handleError(error, "An error occurred while updating the user");
    }
  }

  async deleteUser(id: number): Promise<{ success: boolean; error?: string } | undefined> {
    try {
      const deletePreferredAnime = this.databaseService.preferredAnime.deleteMany({
        where: {
          user_id: id,
        },
      });
      const deleteUser = this.databaseService.user.delete({
        where: {
          id: id,
        },
      });
      await this.databaseService.$transaction([deletePreferredAnime, deleteUser]);
      console.log("User deleted successfully");
      return { success: true };
    } catch (error) {
      await this._handleError(error, "An error occurred while deleting the user");
    }
  }

  async getUser(
    id: number,
  ): Promise<{ success: boolean; data: User | null; error?: string } | undefined> {
    try {
      const response = await this.databaseService.user.findUnique({
        where: {
          id: id,
        },
      });
      console.log("User details retrieved successfully");
      return { success: true, data: response };
    } catch (error) {
      await this._handleError(error, "An error occurred while geting user details");
    }
  }

  private async _handleError(error: unknown, message: string): Promise<never> {
    if (error instanceof BadRequestError) {
      throw error;
    }
    // whatever error that is not due to request payload may be considered as an Internal Server Error
    if (error && typeof error === "object") {
      throw new InternalServerError(message, error);
    } else {
      throw new InternalServerError("An internal server error occured", {});
    }
  }
}
