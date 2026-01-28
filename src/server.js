import chalk from "chalk";
import { app } from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./shared/prisma/client.js";

const now = () => new Date().toISOString();
const info = (m) => console.log(chalk.cyan(`[INFO] ${now()} `) + m);
const ok = (m) => console.log(chalk.green(`[ OK ] ${now()} `) + m);
const warn = (m) => console.log(chalk.yellow(`[WARN] ${now()} `) + m);
const err = (m) => console.error(chalk.red(`[ERR ] ${now()} `) + m);

async function main() {
  console.log(chalk.gray("────────────────────────────────────────────"));
  console.log(chalk.bold.white("SystemOPD API") + chalk.gray(" • ") + (env.nodeEnv === "production" ? chalk.green(env.nodeEnv) : chalk.yellow(env.nodeEnv)));
  console.log(chalk.gray("────────────────────────────────────────────"));
  info(`Port: ${env.port}`);
  info(`CORS: ${env.corsOrigin}`);

  const start = Date.now();
  await prisma.$connect();
  ok(`Connected DB (${Date.now() - start}ms)`);

  const server = app.listen(env.port, () => {
    ok(`API running at ${chalk.underline(`http://localhost:${env.port}`)}`);
  });

  const shutdown = async (signal) => {
    warn(`Received ${signal}. Shutting down...`);
    server.close(async () => {
      try {
        await prisma.$disconnect();
        ok("Disconnected DB");
      } catch (e) {
        err(`Disconnect error: ${String(e?.message || e)}`);
      } finally {
        process.exit(0);
      }
    });
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

main().catch((e) => {
  err("Fatal startup error");
  err(String(e?.stack || e));
  process.exit(1);
});