import runner from "./runner";

export default async function () {
  const filePath = "/tmp/mariadb.sql.gz";

  return runner(
    filePath,
    `mariadb-dump --host=${process.env.MYSQL_HOST} --user=${process.env.MYSQL_USER} --password=${process.env.MYSQL_PASSWORD} --all-databases | gzip > ${filePath}`,
  );
}
