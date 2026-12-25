"use client";

import { useState } from "react";

export default function CalculatorModal({ title, onClose, onSubmit, inputs }) {
  const [results, setResults] = useState(null);
  const [inputValues, setInputValues] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputValues({ ...inputValues, [name]: value });
    setError(null);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Validate required inputs
      const missingInputs = inputs.filter(input => 
        !inputValues[input.name] && input.type !== "select"
      );
      
      if (missingInputs.length > 0) {
        setError(`Please fill in: ${missingInputs.map(i => i.label).join(', ')}`);
        setLoading(false);
        return;
      }

      const result = await onSubmit(inputValues);
      
      if (result.error) {
        setError(result.error);
      } else {
        setResults(result);
      }
    } catch (err) {
      setError("Calculation failed. Please check your inputs.");
    }
    
    setLoading(false);
  };

  const renderInput = (input, index) => {
    if (input.type === "select") {
      return (
        <select
          key={index}
          name={input.name}
          value={inputValues[input.name] || ""}
          onChange={handleInputChange}
          className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-[#7c3aed] focus:border-transparent focus:outline-none text-sm"
        >
          <option value="">Select {input.label}</option>
          {input.options.map((option, idx) => (
            <option key={idx} value={typeof option === 'object' ? option.value : option}>
              {typeof option === 'object' ? option.label : option}
            </option>
          ))}
        </select>
      );
    }

    return (
      <input
        key={index}
        type={input.type || "text"}
        name={input.name}
        value={inputValues[input.name] || ""}
        onChange={handleInputChange}
        placeholder={input.placeholder}
        className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-[#7c3aed] focus:border-transparent focus:outline-none text-sm"
      />
    );
  };

  const renderResults = (results) => {
    return (
      <div className="space-y-3">
        {Object.entries(results).map(([key, value]) => (
          <div key={key} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 rounded-xl text-sm">
            <span className="text-gray-600 dark:text-gray-300 capitalize font-medium">
              {key.replace(/([A-Z])/g, ' $1').trim()}:
            </span>
            <span className="text-gray-900 dark:text-white font-semibold font-mono">{value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-[#131318] p-6 sm:p-7 rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-700">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close calculator"
            className="p-1.5 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {!results ? (
          <>
            {/* Input Form */}
            <div className="space-y-4 mb-6">
              {inputs.map((input, index) => (
                <div key={index}>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    {input.label}
                  </label>
                  {renderInput(input, index)}
                </div>
              ))}
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-500/15 border border-red-200 dark:border-red-500/40 rounded-xl text-red-700 dark:text-red-300 text-sm">
                {error}
              </div>
            )}

            {/* Calculate Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="w-full px-6 py-3 bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-[#7c3aed] transition-all duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Calculating...
                </div>
              ) : (
                "Calculate"
              )}
            </button>
          </>
        ) : (
          <>
            {/* Results */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">Results</h3>
              {renderResults(results)}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setResults(null);
                  setInputValues({});
                  setError(null);
                }}
                className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-sm font-medium"
              >
                Calculate Again
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2.5 bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white rounded-xl hover:from-indigo-600 hover:to-[#7c3aed] transition-all text-sm font-semibold"
              >
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
