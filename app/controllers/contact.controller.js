exports.create = (req, res) => {
  res.send({
    message: "Create contact",
  });
};

exports.findAll = (req, res) => {
  res.send({
    message: "Find all contacts",
  });
};

exports.findOne = (req, res) => {
  res.send({
    message: `Find contact with id=${req.params.id}`,
  });
};

exports.update = (req, res) => {
  res.send({
    message: `Update contact with id=${req.params.id}`,
  });
};

exports.delete = (req, res) => {
  res.send({
    message: `Delete contact with id=${req.params.id}`,
  });
};

exports.deleteAll = (req, res) => {
  res.send({
    message: "Delete all contacts",
  });
};

exports.findAllFavorite = (req, res) => {
  res.send({
    message: "Find all favorite contacts",
  });
};