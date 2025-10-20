function calcPrice(products: any, discountCode: string) {
  let total = 0;
  for (let i = 0; i < products.length; i++) {
    total += products[i].price;
  }

  if (discountCode === "SAVE10") {
    total = total - total * 0.1;
  } else if (discountCode === "SAVE20") {
    total = total - total * 0.2;
  }

  console.log("Final price is " + total);
  return total;
}

calcPrice([{ name: "Book", price: 10 }, { name: "Pen", price: 5 }], "SAVE10");
