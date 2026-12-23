import React from "react";
import Heading3 from "../heading3";
import { poppins } from "@/utils/font";

const ACCOUNT_ROWS = [
  { label: "Bank Account Number", value: "2187101066021" },
  { label: "Bank Name", value: "CANARA BANK" },
  { label: "Bank Account Type", value: "CURRENT" },
  { label: "Beneficiary Name", value: "BEERSHIVA SCHOOL" },
  { label: "IFSC Code", value: "CNRB0002187" },
];

const AccountTable = () => (
  <div className="overflow-x-auto rounded-2xl bg-white border border-[#EFEBF7] shadow-[0_14px_36px_rgba(38,24,75,0.06)]">
    <table className="w-full text-sm sm:text-[15px] min-w-[480px]">
      <tbody className="divide-y divide-[#EFEBF7]">
        {ACCOUNT_ROWS.map((row) => (
          <tr key={row.label} className="hover:bg-[#FAF9FC] transition-colors">
            <td
              className={`${poppins.className} font-semibold text-[#26184B] py-4 px-6 w-1/2`}
            >
              {row.label}
            </td>
            <td className="text-[#5C5570] font-medium py-4 px-6">
              {row.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const AccountDetails = () => {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Heading3 title="Account Details" />
        <div className="mt-10 space-y-6">
          <AccountTable />
          <AccountTable />
        </div>
      </div>
    </section>
  );
};

export default AccountDetails;
