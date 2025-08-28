import mysql from "./mysql.ts";

if (process.env.MYSQL_ENABLE) {
  mysql().then((filePath) => {
    console.log(`Backup database to ${filePath}`);
  });
}
