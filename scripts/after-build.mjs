// next build с output: "export" кладёт сайт в out/. Добавляем туда серверный
// скрипт заявок и .htaccess, чтобы папку out/ можно было загружать на хостинг целиком.
import { copyFileSync } from "node:fs";

const outDir = new URL("../out/", import.meta.url);
for (const file of ["send.php", ".htaccess"]) {
  copyFileSync(new URL(`../${file}`, import.meta.url), new URL(file, outDir));
  console.log(`out/${file} — скопирован`);
}
