import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import {
  toHijri,
  toGregorian,
  getGregorianMonth,
  getHijriMonth,
} from "../dist/index.mjs";

const rl = readline.createInterface({ input, output });

console.log("\n=== Hijri Gregorian Calendar ===");
console.log("1. Gregorian → Hijri");
console.log("2. Hijri → Gregorian");
console.log("3. Gregorian Month");
console.log("4. Hijri Month");
console.log("5. Future Date Validation");

const choice = await rl.question("\nSelect option: ");

try {
  switch (choice) {
    case "1": {
      const date = await rl.question(
        "Enter Gregorian date (DD-MM-YYYY): "
      );

      const result = await toHijri(date);

      console.dir(result, { depth: null });
      break;
    }

    case "2": {
      const date = await rl.question(
        "Enter Hijri date (DD-MM-YYYY): "
      );

      const result = await toGregorian(date);

      console.dir(result, { depth: null });
      break;
    }

    case "3": {
      const month = Number(
        await rl.question("Enter Gregorian month (1-12): ")
      );

      const year = Number(
        await rl.question("Enter Gregorian year: ")
      );

      const result = await getGregorianMonth(month, year);

      console.dir(result.days.slice(0, 5), {
        depth: null,
      });

      break;
    }

    case "4": {
      const month = Number(
        await rl.question("Enter Hijri month (1-12): ")
      );

      const year = Number(
        await rl.question("Enter Hijri year: ")
      );

      const result = await getHijriMonth(month, year);

      console.dir(result.days.slice(0, 5), {
        depth: null,
      });

      break;
    }

    case "5": {
  const date = await rl.question(
    "Enter Gregorian date (DD-MM-YYYY): "
  );

  const modeInput = await rl.question(
    "Enter mode (confirmed/predicted): "
  );

  if (
    modeInput !== "confirmed" &&
    modeInput !== "predicted"
  ) {
    console.log(
      "Invalid mode. Use 'confirmed' or 'predicted'."
    );
    break;
  }

  const result = await toHijri(date, {
    mode: modeInput,
  });

  console.dir(result, {
    depth: null,
  });

  break;
}

    default:
      console.log("Invalid option");
  }
} catch (error) {
  console.error("Error:", error.message);
}

rl.close();