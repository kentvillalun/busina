// Adds one more operator account to the demo company: `npm run operator:add -- <username> <first name> <last name>`.
// The password is random, only its bcrypt hash goes to the database, and the password itself is saved to server/.env
// (git-ignored) as OPERATOR_PASSWORD_<USERNAME>. It is never printed. It refuses a username that is already taken.
import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { disconnectDB, prisma } from "../src/config/db.js";

const ENV_PATH = new URL("../.env", import.meta.url);
const COMPANY_NAME = "PITCO (Demo)"; // the company prisma/seed.js makes

const [username, firstName, lastName] = process.argv.slice(2);
if (!username || !firstName || !lastName) {
  console.error("Usage: npm run operator:add -- <username> <first name> <last name>");
  process.exit(1);
}

const saveToEnv = (key, value) => {
  const current = existsSync(ENV_PATH) ? readFileSync(ENV_PATH, "utf8") : "";
  const line = `${key}=${value}`;
  const pattern = new RegExp(`^${key}=.*$`, "m");
  const next = pattern.test(current) ? current.replace(pattern, line) : current + (current && !current.endsWith("\n") ? "\n" : "") + line + "\n";
  writeFileSync(ENV_PATH, next);
};

async function main() {
  const company = await prisma.company.findUnique({ where: { name: COMPANY_NAME } });
  if (!company) throw new Error(`No company "${COMPANY_NAME}". Run npm run seed first.`);
  if (await prisma.user.findUnique({ where: { username } })) throw new Error(`The username "${username}" is already taken.`);

  const password = randomBytes(9).toString("base64url");
  await prisma.user.create({
    data: { username, firstName, lastName, role: "OPERATOR", companyId: company.id, passwordHash: await bcrypt.hash(password, 10) },
  });

  const key = `OPERATOR_PASSWORD_${username.toUpperCase().replace(/[^A-Z0-9]/g, "_")}`;
  saveToEnv(key, password);
  console.log(`Operator ${username} (${firstName} ${lastName}) added to ${company.name}. Password saved to server/.env as ${key}.`);
}

main()
  .catch((error) => {
    console.error("Could not add the operator:", error.message);
    process.exitCode = 1;
  })
  .finally(disconnectDB);
