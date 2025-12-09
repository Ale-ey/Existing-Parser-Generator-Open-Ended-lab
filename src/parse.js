import antlr4 from "antlr4";
import ExprLexer from "../generated/ExprLexer.js";
import ExprParser from "../generated/ExprParser.js";

function parseInput(input) {
  const chars = new antlr4.InputStream(input);
  const lexer = new ExprLexer(chars);
  const tokens = new antlr4.CommonTokenStream(lexer);
  const parser = new ExprParser(tokens);
  parser.buildParseTrees = true;
  const tree = parser.prog();

  // Print parse tree (LISP-style)
  console.log(tree.toStringTree(parser.ruleNames));
}

const data = `1+2*3
(4+5)*6
`;
console.log("=== Parsing Expression ===");
console.log("Input:");
console.log(data);
console.log("\nParse Tree (LISP-style):");
parseInput(data);
