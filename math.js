function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

// module.exports = add;
// module.exports = add;
// module.exports = sub;

var x = 10;
module.exports = {
  addFn: add,
  subFn: sub,
};
// console.log("math module");
// exports.add = (a, b) => a + b;
// exports.sub = (a, b) => a - b;
