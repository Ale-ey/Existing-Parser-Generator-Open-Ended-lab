import ExprVisitor from "../generated/ExprVisitor.js";

/**
 * Custom visitor for evaluating arithmetic expressions.
 * Extends the generated ExprVisitor and implements semantic actions.
 */
class EvalVisitor extends ExprVisitor {
  /**
   * Visit an integer terminal node and return its numeric value.
   */
  visitInt(ctx) {
    return parseInt(ctx.INT().getText(), 10);
  }

  /**
   * Visit a parenthesized expression and return the value of the inner expression.
   */
  visitParens(ctx) {
    return this.visit(ctx.expr());
  }

  /**
   * Visit a multiplication or division expression.
   * Evaluates left and right operands and applies the operation.
   */
  visitMulDiv(ctx) {
    const left = this.visit(ctx.expr(0));
    const right = this.visit(ctx.expr(1));
    if (ctx.op.text === "*") {
      return left * right;
    }
    return left / right;
  }

  /**
   * Visit an addition or subtraction expression.
   * Evaluates left and right operands and applies the operation.
   */
  visitAddSub(ctx) {
    const left = this.visit(ctx.expr(0));
    const right = this.visit(ctx.expr(1));
    if (ctx.op.text === "+") {
      return left + right;
    }
    return left - right;
  }

  /**
   * Visit a print expression statement and return the evaluated result.
   */
  visitPrintExpr(ctx) {
    const value = this.visit(ctx.expr());
    console.log(`  ${ctx.expr().getText()} = ${value}`);
    return value;
  }

  /**
   * Visit a blank line (no-op).
   */
  visitBlank(ctx) {
    return 0;
  }
}

export default EvalVisitor;
