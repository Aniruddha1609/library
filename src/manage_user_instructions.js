import { input, select } from "@inquirer/prompts";
import { addBook, handleBorrowBooks, listBooks } from "./instructions.js";

const handleBookRequest = async (memory, needTo, predicate) => {
  const name = await input({
    message: `Enter your ${needTo}`,
    validate: (value) => {
      if (value.length === 0) return "Value is invalid";
      return true;
    },
  });
  const outputToShow = predicate(memory, name);
  return outputToShow;
};

export const userFunctions = async (memory) => {
  while (true) {
    const answer = await select({
      message: "SELECT ANY ACTION OF THE USER:",
      choices: [
        {
          name: "RETURN BOOK",
          value: {
            handler: handleBookRequest,
            needTo: "bookName ",
            predicate: addBook,
          },
          description: "CAN ADD BOOKS TO THE LIBRARY",
        },
        {
          name: "BORROW BOOK",
          value: {
            handler: handleBorrowBooks,
          },
          description: "CAN DELETE BOOKS FROM THE LIBRARY",
        },
        {
          name: "LIST BOOKS",
          value: {
            handler: listBooks,
          },
          description: "CAN LIST ALL THE BOOKS",
        },

        {
          name: "MOVE TO PREVIOUS PAGE",
          value: {
            handler: "returnToPrevPage",
          },
          description: "RETURN TO PREVIOUS PAGE",
        },
        {
          name: "EXIT FROM PROGRAM",
          value: {
            handler: Deno.exit,
          },
          description: "SIMPLY EXIT FROM THE PROGRAM",
        },
      ],
    });

    if (answer.handler === "returnToPrevPage") return;
    await answer.handler(
      memory,
      answer.needTo,
      answer.predicate,
    );
  }
};
