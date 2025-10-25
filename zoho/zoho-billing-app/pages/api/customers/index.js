const { Customer } = require('../../../models/associations');
const { Op } = require('sequelize');

export default async function handler(req, res) {
  const { method } = req;

  try {
    switch (method) {
      case 'GET':
        return await getCustomers(req, res);
      case 'POST':
        return await createCustomer(req, res);
      default:
        res.setHeader('Allow', ['GET', 'POST']);
        return res.status(405).json({ error: `Method ${method} Not Allowed` });
    }
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

async function getCustomers(req, res) {
  const { page = 1, limit = 10, search = '' } = req.query;
  const offset = (page - 1) * limit;

  const whereClause = search ? {
    [Op.or]: [
      { name: { [Op.iLike]: `%${search}%` } },
      { email: { [Op.iLike]: `%${search}%` } },
      { company: { [Op.iLike]: `%${search}%` } }
    ]
  } : {};

  const customers = await Customer.findAndCountAll({
    where: whereClause,
    limit: parseInt(limit),
    offset: parseInt(offset),
    order: [['createdAt', 'DESC']]
  });

  return res.status(200).json({
    customers: customers.rows,
    totalCount: customers.count,
    totalPages: Math.ceil(customers.count / limit),
    currentPage: parseInt(page)
  });
}

async function createCustomer(req, res) {
  const customerData = req.body;

  if (!customerData.name || !customerData.email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const existingCustomer = await Customer.findOne({ 
    where: { email: customerData.email } 
  });
  
  if (existingCustomer) {
    return res.status(409).json({ error: 'Customer with this email already exists' });
  }

  const customer = await Customer.create(customerData);
  return res.status(201).json(customer);
}
