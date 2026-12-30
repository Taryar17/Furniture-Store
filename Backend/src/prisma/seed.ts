import { prisma } from "../lib/prisma";
import * as bcrypt from "bcrypt";
import { faker } from "@faker-js/faker";

function createRandomUser() {
  return {
    phone: faker.phone.number({ style: "international" }),
    password: "",
    randToken: faker.internet.jwt(),
  };
}

export const users = faker.helpers.multiple(createRandomUser, {
  count: 5,
});

async function main() {
  console.log("Seeding database with users...");
  const salt = await bcrypt.genSalt(10);
  const password = await bcrypt.hash("12345678", salt);
  for (const user of users) {
    user.password = password;
    await prisma.user.create({ data: user });
  }

  console.log("Seeding completed.");
}

main()
  .then(async () => {
    console.log("Seeding finished successfully.");
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
