// ### Dependency Inversion Principle (DIP):
//     Dependa de abstrações, não de implementações concretas. Isso significa que classes de nível superior não devem depender de classes de nível inferior. Ambos devem depender de abstrações.

import { IndividualCustomer } from "./classes/customer";
import { Message } from "./services/message";
import { Order } from "./classes/order";
import { Persistency } from "./services/persistency";
import { Product } from "./classes/products";
import { ShoppingCart } from "./classes/shopping-cart";
import {
  FiftyPercentDiscount,
  NoDiscount,
  TenPercentDiscount,
} from "./classes/discount";

const fiftyPercentDiscount = new FiftyPercentDiscount();
const tenPercentDiscount = new TenPercentDiscount();
const noDiscount = new NoDiscount();

const shoppingCart = new ShoppingCart(tenPercentDiscount);

const individualCustomer = new IndividualCustomer(
  "clecio",
  "lira",
  "12345678900"
);
const message = new Message();
const persistency = new Persistency();
const order = new Order(shoppingCart, message, persistency, individualCustomer);

shoppingCart.addItem(new Product("camisa", 49.99));
shoppingCart.addItem(new Product("caderno", 29.99));
shoppingCart.addItem(new Product("lapis", 1.99));

console.log(shoppingCart.items);
console.log(shoppingCart.total());
console.log(shoppingCart.totalWithDiscount());
console.log(order.orderStatus);
order.checkout();
console.log(order.orderStatus);
