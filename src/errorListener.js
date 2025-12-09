import antlr4 from "antlr4";

/**
 * Custom error listener for better syntax error reporting.
 * Extends the default ANTLR4 ErrorListener to provide clearer error messages.
 */
class MyErrorListener extends antlr4.error.ErrorListener {
  constructor() {
    super();
    this.errors = [];
  }

  /**
   * Called when a syntax error is encountered during parsing.
   * @param {Object} recognizer - The parser or lexer that encountered the error
   * @param {Object} offendingSymbol - The token that caused the error
   * @param {number} line - Line number where the error occurred
   * @param {number} column - Column number where the error occurred
   * @param {string} msg - Error message from ANTLR
   * @param {Object} e - Exception object (if available)
   */
  syntaxError(recognizer, offendingSymbol, line, column, msg, e) {
    const errorMsg = `Syntax error at line ${line}, column ${column}: ${msg}`;
    console.error(`❌ ${errorMsg}`);
    this.errors.push({
      line: line,
      column: column,
      message: msg,
      offendingSymbol: offendingSymbol ? offendingSymbol.text : null,
    });
  }

  /**
   * Check if any errors were encountered.
   * @returns {boolean} True if errors exist
   */
  hasErrors() {
    return this.errors.length > 0;
  }

  /**
   * Get all collected errors.
   * @returns {Array} Array of error objects
   */
  getErrors() {
    return this.errors;
  }

  /**
   * Clear all collected errors.
   */
  clearErrors() {
    this.errors = [];
  }
}

export default MyErrorListener;
