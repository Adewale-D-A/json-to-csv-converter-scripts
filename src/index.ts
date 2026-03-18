import json2Csv from "./array-to-csv.js";
import fs from "fs";
import readline from "readline/promises";
import { stdin, stdout } from "process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const writeFile = async (loop: 1  |2 ) => {
  const rl = readline.createInterface({ input: stdin, output: stdout });
  try {
    const filename = await rl.question(`${loop === 1 ? "ENTER": "RE-ENTER" } JSON FILE NAME (include the .json file extension): `);

    const readFilePath = path.resolve(
      __dirname,
      `../my-json-files/${filename}`,
    );
    const data = fs.readFileSync(readFilePath, "utf8");
    const json = JSON.parse(data);
    const result = json2Csv(json);

    const writeName = await rl.question("ENTER CSV OUTPUT FILE NAME (exclude the .csv file extension) - OPTIONAL: ");
    rl.close();

    const originalFilename = filename.slice(0, filename.lastIndexOf('.')) || filename
    fs.writeFileSync(writeName ? `${writeName}.csv` : `${originalFilename}-converted.csv`, result.triggerConversion(), "utf8");
    console.log("JSON to CSV file conversion was successful!");
  } catch (error) {
    rl.close()
    console.log("File does not exist or could be not read file, please ensure file with this filename exists in 'my-json-files' folder");
    writeFile(2)
  }
};
writeFile(1);
