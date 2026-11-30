// 1357. Apply Discount Every n Orders
// https://leetcode.com/problems/apply-discount-every-n-orders/description/
// T.C.: O(P), O(M)
// S.C.: O(P), O(1)
/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
var Cashier = function (n, discount, products, prices) {
  this.n = n;
  this.discount = discount;
  this.customId = 0;
  this.price = {};

  for (let i = 0; i < products.length; i++) {
    this.price[products[i]] = prices[i];
  }
};

/**
 * @param {number[]} product
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function (product, amount) {
  this.customId++;
  let payment = 0.0;

  for (let i = 0; i < product.length; i++) {
    payment += this.price[product[i]] * amount[i];
  }

  if (this.customId % this.n === 0) {
    payment -= (payment * this.discount) / 100.0;
  }

  return payment;
};

/**
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */

function runTestCases(ops, inputs, outputs) {
  let obj;
  for (let i = 0; i < ops.length; i++) {
    let result = null;
    if (ops[i] === 'Cashier') {
      obj = new Cashier(...inputs[i]);
    } else if (ops[i] === 'getBill') {
      result = obj.getBill(...inputs[i]);
    }
    console.log(i, ops[i], result, outputs[i], result === outputs[i]);
  }
}

var ops = ['Cashier', 'getBill', 'getBill', 'getBill', 'getBill', 'getBill', 'getBill', 'getBill'],
  inputs = [
    [3, 50, [1, 2, 3, 4, 5, 6, 7], [100, 200, 300, 400, 300, 200, 100]],
    [
      [1, 2],
      [1, 2],
    ],
    [
      [3, 7],
      [10, 10],
    ],
    [
      [1, 2, 3, 4, 5, 6, 7],
      [1, 1, 1, 1, 1, 1, 1],
    ],
    [[4], [10]],
    [
      [7, 3],
      [10, 10],
    ],
    [
      [7, 5, 3, 1, 6, 4, 2],
      [10, 10, 10, 9, 9, 9, 7],
    ],
    [
      [2, 3, 5],
      [5, 3, 2],
    ],
  ],
  outputs = [null, 500.0, 4000.0, 800.0, 4000.0, 4000.0, 7350.0, 2500.0];
runTestCases(ops, inputs, outputs);
