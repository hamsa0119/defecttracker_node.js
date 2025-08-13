const designationRepo = require('../repository/designationrepo');

async function getAllDesignations() {
  return await designationRepo.getAll();
}

async function getDesignationById(id) {
  return await designationRepo.getById(id);
}

async function createDesignation(data) {
  // Here you can add validation or business rules if needed
  return await designationRepo.create(data);
}

async function updateDesignation(id, data) {
  return await designationRepo.update(id, data);
}

async function deleteDesignation(id) {
  return await designationRepo.remove(id);
}

module.exports = {
  getAllDesignations,
  getDesignationById,
  createDesignation,
  updateDesignation,
  deleteDesignation
};
