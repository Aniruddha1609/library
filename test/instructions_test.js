import { assertEquals, assertThrows } from "@std/assert";
import { describe, it } from "@std/testing/bdd";
import { addBook, listBooks } from "../src/instructions.js";

describe("Testing the addBooks functionality", () => {
  const memory = { books: [] };
  it("Returns error if memory is undefined", () => {
    assertThrows(() => addBook({}, "Jane Eyre"));
  });
  it("Reurns book name if the functionality works properly", () => {
    assertEquals(addBook(memory, "Anna"), "Anna");
  });
  it("Reurns book name if the book name already exists", () => {
    assertEquals(addBook(memory, "Anna"), "Anna");
  });
});

describe("Testing the listBooks functionality", () => {
  const memory = {
    books: [{ bookName: "Anna", availability: 1, borrowed: 0 }],
  };
  it("Return book list if there exist any book", () => {
    assertEquals(listBooks(memory), [{
      bookName: "Anna",
      availability: 1,
      borrowed: 0,
    }]);
  });
});
