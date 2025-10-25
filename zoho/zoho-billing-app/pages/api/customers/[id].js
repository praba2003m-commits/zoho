const { Customer, Invoice, Subscription } = require('../../../models/associations');

export default async function handler(req, res) {
  const { method } = req;
  const { id } = req.query;

  try {
    switch (method) {
      case 'GET':
        return await getCustomer(req, res, id);
      case 'PUT':
        return await updateCustomer(req, res, id);
      case 'DELETE':
        return await deleteCustomer(req, res, id);
      default:
        res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
        return res.status(405).json({ error: `Method ${method} Not Allowed` });
    }
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

async function getCustomer(req, res, id) {
  const customer = await Customer.findByPk(id, {
    include: [
      { model: Invoice, as: 'invoices', limit: 10 },
      { model: Subscription, as: 'subscriptions', limit: 5 }
    ]
  });

  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }

  return res.status(200).json(customer);
}

async function updateCustomer(req, res, id) {
  const customer = await Customer.findByPk(id);
  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  await customer.update(req.body);
  return res.status(200).json(customer);
}

async function deleteCustomer(req, res, id) {
  const customer = await Customer.findByPk(id);
  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  await customer.destroy();
  return res.status(204).end();
}
