import React from "react";

type ResetButtonProps = {
  onReset: () => void;
};

const ResetButton: React.FC<ResetButtonProps> = ({ onReset }) => {
  return (
    <button
      onClick={onReset}
      className="mt-6 border-2 border-blue-600 rounded-xl py-3 text-sm hover:bg-blue-50 transition flex items-center gap-2 w-full justify-center"
    >
      <img
        src="/icons/reset-filter.png"
        alt="Reset Filter"
        className="w-5 h-5"
      />
      RESET
    </button>
  );
};

export default ResetButton;
