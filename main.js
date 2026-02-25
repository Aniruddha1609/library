import { manage_user as manageUser } from "./src/manager/manage_user.js";

const main = async () => {
  const memory = {
    superAdmin: { userName: "A", passWord: 1 },
    admin: [],
    users: [],
    books: [],
  };
  while (true) {
    try {
      await manageUser(memory);
    } catch (error) {
      console.error(error);
    }
  }
};

main();
