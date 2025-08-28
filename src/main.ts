import mysql from "./mysql.ts";

console.log("MYSQL_ENABLE", process.env.MYSQL_ENABLE);
if (process.env.MYSQL_ENABLE) {
  mysql().then((filePath) => {
    console.log(`Backup database to ${filePath}`);
  });
}
