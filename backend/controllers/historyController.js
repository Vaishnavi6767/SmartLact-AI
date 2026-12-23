const History = require('../models/History');

const getHistory = async (req, res) => {
  try {
    const { date } = req.query; // optional date filter (YYYY-MM-DD)
    
    let query = { user: req.user.id };

    if (date) {
      const startOfDay = new Date(date);
      const endOfDay = new Date(date);
      endOfDay.setDate(endOfDay.getDate() + 1);

      query.createdAt = {
        $gte: startOfDay,
        $lt: endOfDay
      };
    }

    const history = await History.find(query).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch history' });
  }
};

module.exports = { getHistory };
