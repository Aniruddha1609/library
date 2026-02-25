import { select } from "@inquirer/prompts";
import {
  loginSignupManageSuperAdmin,
  loginSignupManageUser,
} from "./login_signup_manager.js";
// import { userFunctions } from "../manage_user_instructions.js";

export const manage_user = async (memory) => {
  const answer = await select({
    message: "*** SELECT YOUR POSITION ***",
    choices: [
      {
        name: "SUPER ADMIN",
        value: loginSignupManageSuperAdmin,
        description: "Will get all the functions of admin",
      },
      // {
      //   name: "ADMIN",
      //   value: { handler: loginSignupManageAdmi },
      //   description: "Will get all the functions of admin",
      // },
      {
        name: "USER",
        value: loginSignupManageUser,
        description: "Will get all the functions of admin",
      },
    ],
  });
  const result = await answer(memory);
  return result;
};
