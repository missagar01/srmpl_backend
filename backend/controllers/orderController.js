const orderService = require('../services/orderService');

const insertOrder = async (req, res, next) => {
  try {
    let payload = req.body;

    // If it's an array of orders, process the first one
    if (Array.isArray(payload)) {
      const [firstPayload] = payload;
      payload = firstPayload;
    }

    let header, items;

    // Detect if this is the external payload format
    if (payload && (payload.po_number || payload.order_variants)) {
      const mapped = orderService.mapExternalPayload(payload);
      header = mapped.header;
      items = mapped.items;
    } else if (payload) {
      header = payload.header;
      items = payload.items || payload.body;
    }

    if (!header || !items || !Array.isArray(items) || items.length === 0) {
      const err = new Error('Required fields missing (header, items[] or body[]).');
      err.statusCode = 400;
      err.type = 'VALIDATION_ERROR';
      return next(err);
    }

    await orderService.createOrder({ header, items });
    res.status(200).json({ status: true, message: 'Order created successfully.' });
  } catch (err) {
    next(err);
  }
};

module.exports = { insertOrder };
