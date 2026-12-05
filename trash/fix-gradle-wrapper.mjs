#!/usr/bin/env node
// Expo 57.0.34 gera o wrapper Android com Gradle 9.3.1, mas o AGP atual exige
// 9.4.1+. O prebuild recria o arquivo, entao corrigimos depois de gerar.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const file = process.argv[2] ?? "android/gradle/wrapper/gradle-wrapper.properties";
const version = process.argv[3] ?? "9.4.1";

if (!existsSync(file)) {
  console.error(`fix-gradle-wrapper: arquivo ausente: ${file}`);
  process.exit(1);
}

const before = readFileSync(file, "utf8");
let after = before.replace(/gradle-[0-9.]+-bin\.zip/, `gradle-${version}-bin.zip`);
// Hash antigo nao vale para a distribuicao nova; o Gradle valida e falha.
after = after
  .split("\n")
  .filter((line) => !line.startsWith("distributionSha256Sum="))
  .join("\n");

if (after === before) {
  console.error(`fix-gradle-wrapper: distributionUrl nao encontrada em ${file}`);
  process.exit(1);
}

writeFileSync(file, after);
console.log(`fix-gradle-wrapper: Gradle ${version} em ${file}`);
