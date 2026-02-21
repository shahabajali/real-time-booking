import Expert from "../models/Expert.js";

export const getExperts = async (req, res, next) => {
  try {
    const { page = 1, limit = 5, category, search } = req.query;

    const query = {};

    if (category) query.category = category;
    if (search) query.$text = { $search: search };

    const experts = await Expert.find(query)
      .select("name category experience rating")
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Expert.countDocuments(query);

    res.json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      experts,
    });
  } catch (error) {
    next(error);
  }
};

export const getExpertById = async (req, res, next) => {
  try {
    const expert = await Expert.findById(req.params.id);

    if (!expert)
      return res.status(404).json({ message: "Expert not found" });

    res.json({ success: true, expert });
  } catch (error) {
    next(error);
  }
};