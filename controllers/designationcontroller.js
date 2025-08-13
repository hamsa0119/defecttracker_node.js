const designationService = require('../services/designationservice');

async function getAll(req, res) {
  const designations = await designationService.getAllDesignations();
  res.json(designations);
}

async function getById(req, res) {
  const id = req.params.id;
  const designation = await designationService.getDesignationById(id);
  if (!designation) return res.status(404).json({ message: 'Not found' });
  res.json(designation);
}

async function create(req, res) {
  const data = req.body;
  const newDesignation = await designationService.createDesignation(data);
  res.status(201).json(newDesignation);
}

async function update(req, res) {
  const id = req.params.id;
  const data = req.body;
  const updated = await designationService.updateDesignation(id, data);
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
}

async function remove(req, res) {
  const id = req.params.id;
  const deleted = await designationService.deleteDesignation(id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted successfully' });
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
