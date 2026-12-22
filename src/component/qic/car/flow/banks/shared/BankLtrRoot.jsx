import React from "react";

const BankLtrRoot = ({ children, className = "" }) => (
  <div dir="ltr" lang="en" className={`bank-ltr-root w-full ${className}`.trim()}>
    {children}
  </div>
);

export default BankLtrRoot;
