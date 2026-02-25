import { checkbox } from "@inquirer/prompts";

function* idGenerator() {
  let id = 1;
  while (true) yield id++;
}

const isBookPresent = (memory, name) => {
  for (let index = 0; index < memory.books.length; index++) {
    if (memory.books[index].bookName === name) return [true, index];
  }
  return [false];
};

const updateLibrary = (memory, name) => {
  const [isBookAvail, index] = isBookPresent(memory, name);
  if (isBookAvail) {
    memory.books[index].availavility += 1;
    return memory.books[index].bookName;
  }
  memory.books.push({
    bookName: name,
    availavility: 1,
    borrowed: 0,
  });
  return memory.books;
};

const bookId = idGenerator();
export const addBook = updateLibrary.bind({ bookId });

const deleteBooks = (names, memory) => {
  loop: for (const name of names) {
    const [isBookAvail, index] = isBookPresent(memory, name);
    if (isBookAvail && memory.books[index].availavility !== 1) {
      memory.books[index].availavility--;
      continue loop;
    }
    if (isBookAvail && memory.books[index].availavility === 1) {
      memory.books.splice(index, 1);
    }
  }
  listBooks(memory);
};

export const listBooks = (memory) => {
  if (memory.books.length === 0) {
    console.log("NO BOOK IS IN THE LIBRARY");
    return;
  }
  console.log(memory.books);
  return;
};

export const handleDeleteBooks = async (memory) => {
  if (memory.books.length === 0) {
    console.log("NO BOOK IS IN THE LIBRARY");
    return;
  }
  const answer = await checkbox({
    message: "Delete Books",
    choices: memory.books.map((books) => ({
      name: books.bookName,
      value: books.bookName,
    })),
  });
  deleteBooks(answer, memory);

  return;
};

export const handleBorrowBooks = async (memory) => {
  if (memory.books.length === 0) {
    console.log("NO BOOK IS IN THE LIBRARY");
    return;
  }
  const answer = await checkbox({
    message: "BORROW BOOKS",
    choices: memory.books.map((books) => ({
      name: books.bookName,
      value: books.bookName,
    })),
  });
  deleteBooks(answer, memory);
  return;
};

const returnBook = (names, memory) => {
  for (const name of names) {
    const [isBookAvail, index] = isBookPresent(memory, name);
    if (!isBookAvail) {
      console.log("BOOK IS NOT IN THE LIST");
      return;
    }
    if (isBookAvail && memory.books[index].availavility === 1) {
      memory.books.splice(index, 1);
    }
    if (isBookAvail && memory.books[index].availavility !== 1) {
      memory.books[index].availavility--;
    }
  }
};

export const handleReturnBook = async (memory) => {
  const answer = await checkbox({
    message: "RETURN BOOKS",
    choices: memory.users.books.map((books) => ({
      name: books.bookName,
      value: books.bookName,
    })),
  });
  return returnBook(answer, memory);
};
