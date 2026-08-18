import { AnimeEnum } from "@prisma/client";

export interface IUser {
  name: string;
  username: string;
  password: string;
}

export interface IPreferredAnime {
  anime_name: AnimeEnum;
  user_id: number;
}
