import Order from '../models/Order.js';

function parsePayload(req) {
  return req.method === 'POST' ? req.body : req.query;
}

export async function initiatePayment(req, res, next) {
  try {
    const { orderId } = req.body;
    if (!orderId) {
      return res.status(400).json({ message: 'Order ID is required.' });
    }

    const order = await Order.findById(orderId).populate('user', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found.' });
    if (order.paymentStatus !== 'pending') {
      return res.status(400).json({ message: 'Payment already processed for this order.' });
    }

    const payload = new URLSearchParams({
      store_id: process.env.SSLCOMMERZ_STORE_ID || '',
      store_passwd: process.env.SSLCOMMERZ_STORE_PASSWORD || '',
      total_amount: order.totalAmount.toFixed(2),
      currency: 'BDT',
      tran_id: order.transactionId,
      success_url: `${process.env.SERVER_URL}/api/payments/sslcommerz/success?orderId=${order._id}`,
      fail_url: `${process.env.SERVER_URL}/api/payments/sslcommerz/fail?orderId=${order._id}`,
      cancel_url: `${process.env.SERVER_URL}/api/payments/sslcommerz/cancel?orderId=${order._id}`,
      ipn_url: `${process.env.SERVER_URL}/api/payments/sslcommerz/ipn`,
      cus_name: order.user.name || order.user.email,
      cus_email: order.user.email,
      cus_add1: order.shippingAddress || 'N/A',
      cus_country: 'Bangladesh',
      product_name: 'Ummah Sunnah Order',
      product_category: 'Ecommerce',
      product_profile: 'general',
      num_of_item: String(order.items.length || 1),
    });

    const response = await fetch('https://sandbox.sslcommerz.com/gwprocess/v4/api.php', {
      method: 'POST',
      body: payload,
    });

    const data = await response.json();
    if (!data || !data.GatewayPageURL) {
      return res.status(502).json({ message: 'Failed to initialize SSLCommerz payment.', details: data });
    }

    res.json({ data: { url: data.GatewayPageURL } });
  } catch (error) {
    next(error);
  }
}

export async function handleSslCommerzSuccess(req, res, next) {
  try {
    const payload = parsePayload(req);
    const order = await Order.findOne({ transactionId: payload.tran_id });
    if (!order) return res.status(404).send('Order not found.');

    order.paymentStatus = 'completed';
    order.orderStatus = 'processing';
    await order.save();

    res.redirect(`${process.env.FRONTEND_URL}/order-confirmation?orderId=${order._id}&status=success`);
  } catch (error) {
    next(error);
  }
}

export async function handleSslCommerzFail(req, res, next) {
  try {
    const payload = parsePayload(req);
    const order = await Order.findOne({ transactionId: payload.tran_id });
    if (order) {
      order.paymentStatus = 'failed';
      await order.save();
    }
    res.redirect(`${process.env.FRONTEND_URL}/order-confirmation?orderId=${order?._id || payload.order_id || ''}&status=failed`);
  } catch (error) {
    next(error);
  }
}

export async function handleSslCommerzCancel(req, res, next) {
  try {
    const payload = parsePayload(req);
    const order = await Order.findOne({ transactionId: payload.tran_id });
    if (order) {
      order.paymentStatus = 'failed';
      await order.save();
    }
    res.redirect(`${process.env.FRONTEND_URL}/checkout?cancelled=true&orderId=${order?._id || payload.order_id || ''}`);
  } catch (error) {
    next(error);
  }
}

export async function handleSslCommerzIPN(req, res, next) {
  try {
    const payload = req.body;
    const order = await Order.findOne({ transactionId: payload.tran_id });
    if (!order) return res.status(404).send('Order not found.');

    if (payload.status === 'VALID' || payload.status === 'SUCCESS') {
      order.paymentStatus = 'completed';
      order.orderStatus = 'processing';
      await order.save();
    }

    res.status(200).send('IPN received');
  } catch (error) {
    next(error);
  }
}
