import { select } from "@inquirer/prompts";
import { superAdminLogin, userLogin, userSignUp } from "../signup_login.js";
import { userFunctions } from "../manage_user_instructions.js";

export const loginSignupManageSuperAdmin = async (memory) => {
  const answer = await select({
    message: "*** LOGIN / SIGNUP ***",
    choices: [
      {
        name: "LOGIN",
        value: { handler: superAdminLogin },
        description: "WILL GET ALL FUNCTIONS OF SUPER ADMIN:",
      },
      {
        name: "EXIT FROM PROGRAM",
        value: {
          handler: Deno.exit,
        },
        description: "Simply exit from the program",
      },
    ],
  });

  const result = await answer.handler(memory);
  if (result) return userFunctions(memory);
};

// export const returnToPrevPage = () => {
//   return;
// };

export const loginSignupManageUser = async (memory) => {
  const answer = await select({
    message: "*** LOGIN / SIGNUP ***",
    choices: [
      {
        name: "SIGNUP",
        value: { handler: userSignUp },
        description: "WILL GET ALL FUNCTIONS OF SUPER ADMIN:",
      },
      {
        name: "LOGIN",
        value: { handler: userLogin },
        description: "WILL GET ALL FUNCTIONS OF SUPER ADMIN:",
      },
      {
        name: "GO TO PREVIOUS PAGE",
        value: "returnToPrevPage",
        description: "CAN MOVE TO PREVIOUS PAGE",
      },
      {
        name: "EXIT FROM PROGRAM",
        value: {
          handler: Deno.exit,
        },
        description: "Simply exit from the program",
      },
    ],
  });
  if (answer === "returnToPrevPage") return;
  await answer.handler(memory);
  // if (answer.handler === returnToPrevPage) return;
  return loginSignupManageUser(memory);
};
