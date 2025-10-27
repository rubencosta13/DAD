console.clear();
console.log("START");
let price = null;
let finalPrice = null;

const getPriceWithTaxes = async () => {
  const responsePrice = await simulateHttpRequest("price", null, 100);
  return await simulateHttpRequest("addtaxes", responsePrice.data, null, 100);
};

const doIt = async () => {
  // const { data: price } = await simulateHttpRequest(
  //   "price",
  //   null,
  //   200,
  //   true,
  //   false
  // );
  // const { data: afterTaxes } = await simulateHttpRequest(
  //   "addtaxes",
  //   price,
  //   null,
  //   true,
  //   false
  // );

  const [p1, p2, p3, resultFinalPrice] = await Promise.all([
    simulateHttpRequest("something"),
    simulateHttpRequest("something?a=1&b=2"),
    simulateHttpRequest("something?size=50"),
    getPriceWithTaxes(),
  ]);

  console.log(resultFinalPrice.data);
};

(async () => {
  await doIt();
})();
console.log("END");
