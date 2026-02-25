export const manageSuperAdmin = async ({ memory }) => {
  const answer = await select({
    message: "*** SELECT YOUR TASK ***",
    choices: [
      {
        name: "ADD ADMIN",
        value: { handler: memoryFns.superAdminFunctions },
        description: "CAN ADD ADMIN",
      },
      {
        name: "ADD BOOKS",
        value: { handler: memoryFns.adminFunctions },
        description: "CAN ADD BOOKS",
      },
      {
        name: "DELETE BOOKS",
        value: { handler: memoryFns.adminFunctions },
        description: "DELETE MULTIPLE BOOKS",
      },
    ],
  });
  const result = await answer.handler(memory);
  return result;
};
