function spin(params, store) {
  console.log('cool spin!');

  let highest = Math.random();
  for (let i = 0; i < 1_000_000_000; i++) {
    const rand = Math.random();
    highest = Math.max(highest, rand);
  }

  console.log('highest:', highest);
  console.log('params:', params);
  console.log('store:', store);
}
