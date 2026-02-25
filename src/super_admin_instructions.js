import { password } from "@inquirer/prompts";

function* idGenerator() {
  let id = 1;
  while (true) yield id++;
}

const isAdminPresent = (memory, name) => {
  for (let index = 0; index < memory.admin.length; index++) {
    if (memory.admin[index].adminName === name) return true;
  }
  return false;
};

const isUserPresent = (memory, name) => {
  for (let index = 0; index < memory.users.length; index++) {
    if (memory.users[index].name === name) return [true, index];
  }

  return [false];
};

export const createAdmin = (memory, name) => {
  if (isAdminPresent(memory, name)) {
    throw "ADMIN IS ALREADY PRESENT";
  }

  const [isUserExist, index] = isUserPresent(memory, name);

  if (!isUserExist) {
    console.log("INVALID USERNAME");
    return;
  }
  memory.admin.push({
    adminName: name,
    password: memory.users[index].passWord,
  });
  console.log(memory.admin);

  return;
};

const adminId = idGenerator();

export const addAdmin = createAdmin.bind({ adminId });
