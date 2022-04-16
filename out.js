const store = {};
store["a"] = 5;
store["b"] = 3;
store["c"] = 9;

function lifecycle() {
  // coolStuff
  spin({ a: store["a"], b: store["b"] }, store);
  // neatStuff
  count({ a: 5, b: 6 }, store);
}
