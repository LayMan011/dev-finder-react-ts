import { GithibUser } from "types";

export const isGithubUser = (user: any): user is GithibUser => 'id' in user;