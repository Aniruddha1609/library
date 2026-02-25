import { input, select } from "@inquirer/prompts";
import { handleDeleteBooks } from "../instructions.js";

const handleRequest = async (memory, needTo, predicate) => {
  const userInput = await input({
    message: `Enter your ${needTo}`,
    validate: (value) => {
      if (value.length === 0) return "Value is invalid";
      return true;
    },
  });
  const outputToShow = predicate(memory, userInput);
  return outputToShow;
};

export const manage_instructions = async ({ memory, memoryFns }) => {
  if (memory === undefined) throw new Error("Memory is undefined");

  const answer = await select({
    message: "Select an operation for library:",
    choices: [
      {
        name: `ADD ADMIN`,
        value: {
          handler: handleRequest,
          needTo: "username ",
          predicate: memoryFns.addAdmin,
        },
        description: "ADDS USER AS AN ADMIN",
      },
      {
        name: `ADD BOOK`,
        value: {
          handler: handleRequest,
          needTo: "bookname ",
          predicate: memoryFns.addBook,
        },
        description: "ADDS A BOOK TO THE LIBRARY",
      },
      {
        name: `DELETE BOOK`,
        value: {
          handler: handleDeleteBooks,
        },
        description: "DELETE BOOKS FROM THE LIBRARY",
      },
      {
        name: `List Books`,
        value: {
          handler: memoryFns.listBooks,
        },
        description: "List all books in the library",
      },
      {
        name: "MOVE TO PREVIOUS PAGE",
        value: {
          handler: "returnToPrevPage",
        },
        description: "RETURN TO PREVIOUS PAGE",
      },
      {
        name: `Exit from Program`,
        value: {
          handler: Deno.exit,
        },
        description: "Simply exit from the program",
      },
    ],
  });
  if (answer.handler === "returnToPrevPage") return;
  await answer.handler(memory, answer.needTo, answer.predicate);
  return manage_instructions({ memory, memoryFns });
};
