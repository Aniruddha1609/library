import { input, password } from "@inquirer/prompts";
import { addBook, handleDeleteBooks, listBooks } from "./instructions.js";
import { manage_instructions } from "./manager/manage_superAdmin_instructions.js";
import { userFunctions } from "./manage_user_instructions.js";
import { addAdmin } from "./super_admin_instructions.js";

const isUserNameExist = (userName, memory) => {
  for (const user of memory.users) {
    if (user.name === userName) return true;
  }
  return false;
};

const isPassWordExist = (passWord, memory) => {
  for (const user of memory.users) {
    if (user.passWord === passWord) return true;
  }
  return false;
};

const addUser = (memory, userName, passWord) => {
  memory.users.push({ name: userName, passWord: passWord, books: [] });
};

export const superAdminLogin = async (memory) => {
  const userName = await input({
    message: `ENTER YOUR USERNAME`,
    validate: (value) => {
      if (value.length === 0 || value !== memory.superAdmin.userName) {
        return "Value is invalid";
      }
      return true;
    },
  });

  const passWord = await input({
    message: `ENTER YOUR PASSWORD`,
    validate: (value) => {
      if (
        value.length === 0 || parseInt(value) !== memory.superAdmin.passWord
      ) {
        return "Value is invalid";
      }
      return true;
    },
  });
  const memoryFns = { addBook, handleDeleteBooks, listBooks, addAdmin };
  return manage_instructions({ memory, memoryFns });
};

export const userSignUp = async (memory) => {
  const userName = await input({
    message: `ENTER YOUR USERNAME`,
    validate: (value) => {
      if (isUserNameExist(value, memory)) return "USERNAME ALREADY EXISTS";
      if (value.length === 0) return "ENTER A VALID USERNAME";
      return true;
    },
  });

  const passWord = await password({
    message: `ENTER YOUR PASSWORD`,
    mask: "*",
    validate: (value) => {
      if (value.length === 0) return "ENTER A VALID PASSWORD";
      return true;
    },
  });

  addUser(memory, userName, passWord);
  return memory.users;
};

export const userLogin = async (memory) => {
  const userName = await input({
    message: `ENTER YOUR USERNAME`,
    validate: (value) => {
      if (
        value.length === 0 ||
        (!(isUserNameExist(value, memory))) && value !== "exit"
      ) {
        return "Value is invalid";
      }
      return true;
    },
  });

  if (userName === "exit") return;

  const passWord = await password({
    message: `ENTER YOUR PASSWORD`,
    mask: "*",
    validate: (value) => {
      if (
        value.length === 0 || (!(isPassWordExist(value, memory)))
      ) {
        return "Value is invalid";
      }
      return true;
    },
  });

  return userFunctions(memory, userName, passWord);
};
