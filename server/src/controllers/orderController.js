import crypto from 'crypto';
import Order from '../models/Order.js';

export async function createOrder(req, res, next) {
  try {
    const { items = [], totalAmount = 0, shippingAddress = '', paymentMethod = 'sslcommerz' } = req.body;
    const transactionId = crypto.randomUUID();

    const order = await Order.create({
      user: req.userId,
      items: items.map((item) => ({
        product: item.product,
        quantity: item.quantity,
        price: item.price,
      })),
      totalAmount,
      shippingAddress,
      paymentMethod,
      paymentStatus: 'pending',
      orderStatus: 'created',
      transactionId,
    });

    res.status(201).json({ data: order });
  } catch (error) {
    next(error);
  }
}

export async function listOrders(req, res, next) {
  try {
    const query = req.isAdmin ? {} : { user: req.userId };
    const orders = await Order.find(query).populate('user', 'name email');
    res.json({ data: orders });
  } catch (error) {
    next(error);
  }
}

export async function getOrder(req, res, next) {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    if (!req.isAdmin && order.user._id.toString() !== req.userId) {
      return res.status(403).json({ message: 'Access denied.' });
    }
    res.json({ data: order });
  } catch (error) {
    next(error);
  }
}

export async function updateOrderStatus(req, res, next) {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found.' });

    order.orderStatus = status || order.orderStatus;
    if (status === 'shipped' || status === 'delivered') {
      order.paymentStatus = 'completed';
    }
    await order.save();
    res.json({ data: order });
  } catch (error) {
    next(error);
  }
}
