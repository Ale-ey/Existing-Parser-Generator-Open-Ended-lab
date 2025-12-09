import antlr4 from "antlr4";
import ExprLexer from "../generated/ExprLexer.js";
import ExprParser from "../generated/ExprParser.js";
import EvalVisitor from "./evalVisitor.js";
import MyErrorListener from "./errorListener.js";

/**
 * Parse and evaluate arithmetic expressions using the visitor pattern.
 * @param {string} input - The input string containing expressions
 */
function parseAndEvaluate(input) {
  const chars = new antlr4.InputStream(input);
  const lexer = new ExprLexer(chars);
  const tokens = new antlr4.CommonTokenStream(lexer);
  const parser = new ExprParser(tokens);

  // Remove default error listeners and add custom one
  const errorListener = new MyErrorListener();
  parser.removeErrorListeners();
  parser.addErrorListener(errorListener);

  parser.buildParseTrees = true;
  const tree = parser.prog();

  // Check for syntax errors
  if (errorListener.hasErrors()) {
    console.error("\n❌ Parsing failed due to syntax errors.");
    return;
  }

  // Evaluate using visitor
  console.log("\n=== Evaluation Results ===");
  const visitor = new EvalVisitor();
  visitor.visit(tree);
}

const data = `1+2*3
(4+5)*6
10/2-1
`;
console.log("=== Parsing and Evaluating Expressions ===");
console.log("Input:");
console.log(data);

parseAndEvaluate(data);

// Example with syntax error
console.log("\n\n=== Testing Error Handling ===");
const errorData = `1+2*
(4+5
`;
console.log("Input (with errors):");
console.log(errorData);
parseAndEvaluate(errorData);
