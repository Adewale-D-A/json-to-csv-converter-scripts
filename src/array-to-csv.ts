import { extractPaymentStructure } from "./format-extractor.js";

/**
 * @description Converts an Array of Objects to CSV format
 * @param {Array} data - The array of objects to be converted
 * @returns {Object} - An object with a triggerConversion method
 */
export default function json2Csv(
  data: any[],
) {
  const triggerConversion = () => {
    const csv = data
      .reduce((total, cur, index) => {
        if (index === 0) {
          // Header
          total.push(
            extractPaymentStructure(cur) //Function that defines the strcuture of the object and how to extract the userful data
              .map((x) => `"${x[0]}"`) //Specifically related to the spreasheet column label header
              .join(",")
          );
        }
        // Rows
        total.push(
            extractPaymentStructure(cur) //Function that defines the strcuture of the object and how to extract the userful data
            .map((x) => `"${x[1]}"`) //Specifically to for the spreadsheet row values
            .join(",")
        );
        return total;
      }, [])
      .join("\r\n");
    return csv;
  };
  return { triggerConversion };
}
