

/**
 * @description Defines the header label and object structure
 * @param {Object} it - An array entry
 * @returns {Object} - Am array of expected output header and entry location in the object
 */

export const extractPaymentStructure = (it: { [key: string]: any }) => {
  return [
    ["ID", it?.id ?? ""],
    ["FULLNAME", it?.fullName ?? ""],
    ["EMAIL", it?.email ?? ""],
    ["PHONE NUMBER", it?.phone ?? ""],
    ["COUNTRY", it?.country ?? ""],
    ["ROLE",it?.role ?? ""],
    ["PAYMENT PROVIDER", it?.paymentProvider ?? ""],
    ["ACTIVE", it?.isActive ? "YES": "NO"],
    ["DATE CREATED", it?.createdAt ?? ""],
  ];
};