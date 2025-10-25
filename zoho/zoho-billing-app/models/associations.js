const Customer = require('./Customer');
const Invoice = require('./Invoice');
const InvoiceItem = require('./InvoiceItem');
const Product = require('./Product');
const Subscription = require('./Subscription');

// Customer - Invoice (One-to-Many)
Customer.hasMany(Invoice, { foreignKey: 'customerId', as: 'invoices' });
Invoice.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });

// Invoice - InvoiceItem (One-to-Many)
Invoice.hasMany(InvoiceItem, { foreignKey: 'invoiceId', as: 'items' });
InvoiceItem.belongsTo(Invoice, { foreignKey: 'invoiceId', as: 'invoice' });

// Product - InvoiceItem (One-to-Many)
Product.hasMany(InvoiceItem, { foreignKey: 'productId', as: 'invoiceItems' });
InvoiceItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

// Customer - Subscription (One-to-Many)
Customer.hasMany(Subscription, { foreignKey: 'customerId', as: 'subscriptions' });
Subscription.belongsTo(Customer, { foreignKey: 'customerId', as: 'customer' });

module.exports = {
  Customer,
  Invoice,
  InvoiceItem,
  Product,
  Subscription
};
