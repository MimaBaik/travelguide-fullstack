// Controller generik untuk resource read-only (destinations, hotels, foods, articles)
export const listAll = (Model) => async (req, res, next) => {
  try {
    const items = await Model.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
};

export const getOne = (Model) => async (req, res, next) => {
  try {
    const item = await Model.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Data tidak ditemukan." });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};
