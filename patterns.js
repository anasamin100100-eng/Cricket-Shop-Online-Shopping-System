// Design-pattern implementations converted from the original C# project.
class DatabaseManager {
  static instance;
  constructor(){ if(DatabaseManager.instance) return DatabaseManager.instance; DatabaseManager.instance=this; }
  static getInstance(){ return DatabaseManager.instance || new DatabaseManager(); }
  getStatus(){ return 'Database Connected Successfully!'; }
}

class CricketBall { getName(){return 'Cricket Ball'} getPrice(){return 2500} getIcon(){return '🔴'} }
class CricketBat { getName(){return 'Cricket Bat'} getPrice(){return 8000} getIcon(){return '🏏'} }
class CricketPads { getName(){return 'Leg Guards (Pads)'} getPrice(){return 4500} getIcon(){return '🦵'} }
class ColourfulKit { getName(){return 'Colourful Kit'} getPrice(){return 6000} getIcon(){return '👕'} }
class WhiteKit { getName(){return 'White Kit'} getPrice(){return 5500} getIcon(){return '🤍'} }
class CricketShoes { getName(){return 'Cricket Shoes'} getPrice(){return 7000} getIcon(){return '👟'} }
class CricketHelmet { getName(){return 'Cricket Helmet'} getPrice(){return 5000} getIcon(){return '⛑️'} }

class ProductFactory { createProduct(){throw new Error('Override createProduct') } }
class CricketBallFactory extends ProductFactory { createProduct(){return new CricketBall()} }
class CricketBatFactory extends ProductFactory { createProduct(){return new CricketBat()} }
class CricketPadsFactory extends ProductFactory { createProduct(){return new CricketPads()} }
class ColourfulKitFactory extends ProductFactory { createProduct(){return new ColourfulKit()} }
class WhiteKitFactory extends ProductFactory { createProduct(){return new WhiteKit()} }
class CricketShoesFactory extends ProductFactory { createProduct(){return new CricketShoes()} }
class CricketHelmetFactory extends ProductFactory { createProduct(){return new CricketHelmet()} }

class CashPayment { get methodName(){return 'Cash on Delivery'} pay(amount,log){log(`[Strategy] Rs.${amount.toFixed(0)} paid using Cash on Delivery.`)} }
class CardPayment { get methodName(){return 'Credit / Debit Card'} pay(amount,log){log(`[Strategy] Rs.${amount.toFixed(0)} paid using Card.`)} }
class OnlinePayment { get methodName(){return 'Online Banking'} pay(amount,log){log(`[Strategy] Rs.${amount.toFixed(0)} paid using Online Banking.`)} }
class PaymentContext { setPaymentMethod(s){this.strategy=s} makePayment(amount,log){if(this.strategy)this.strategy.pay(amount,log)} }

class Customer { constructor(name,notify){this.name=name;this.notify=notify} update(message){this.notify(`[Observer] ${this.name} received: ${message}`)} }
class Order { constructor(){this.customers=[]} subscribe(c){this.customers.push(c)} notify(message){this.customers.forEach(c=>c.update(message))} }

class BasicProduct { getDescription(){return 'Product'} getCost(){return 0} }
class ProductDecorator { constructor(product){this.product=product} }
class GiftWrapDecorator extends ProductDecorator { getDescription(){return this.product.getDescription()+' + Gift Wrap'} getCost(){return this.product.getCost()+200} }
