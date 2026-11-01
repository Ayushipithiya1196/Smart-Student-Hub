import Opportunity from '../models/Opportunity.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Get all active opportunities (internships, hackathons, jobs)
// @route   GET /api/v1/opportunities
// @access  Public / Private
export const getOpportunities = asyncHandler(async (req, res) => {
  const { category, search } = req.query;

  let query = { isActive: true };

  if (category && category !== 'all') {
    query.category = new RegExp(category, 'i');
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { organization: { $regex: search, $options: 'i' } },
    ];
  }

  const opportunities = await Opportunity.find(query).sort({ createdAt: -1 });

  res.json({
    success: true,
    count: opportunities.length,
    data: opportunities,
  });
});

// @desc    Create a new opportunity (Admin creation)
// @route   POST /api/v1/opportunities
// @access  Private (Admin)
export const createOpportunity = asyncHandler(async (req, res) => {
  const { title, category, organization, location, stipend, deadline, description, eligibility, applyUrl } = req.body;

  if (!title || !category || !organization || !deadline) {
    res.status(400);
    throw new Error('Please fill in required fields: title, category, organization, deadline');
  }

  const opp = await Opportunity.create({
    title,
    category,
    organization,
    location,
    stipend,
    deadline,
    description,
    eligibility,
    applyUrl,
  });

  res.status(201).json({
    success: true,
    message: 'Opportunity posted successfully',
    data: opp,
  });
});

// @desc    Update an opportunity
// @route   PUT /api/v1/opportunities/:id
// @access  Private (Admin)
export const updateOpportunity = asyncHandler(async (req, res) => {
  const opp = await Opportunity.findById(req.params.id);

  if (!opp) {
    res.status(404);
    throw new Error('Opportunity not found');
  }

  const updatedOpp = await Opportunity.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.json({
    success: true,
    message: 'Opportunity updated successfully',
    data: updatedOpp,
  });
});

// @desc    Delete an opportunity
// @route   DELETE /api/v1/opportunities/:id
// @access  Private (Admin)
export const deleteOpportunity = asyncHandler(async (req, res) => {
  const opp = await Opportunity.findById(req.params.id);

  if (!opp) {
    res.status(404);
    throw new Error('Opportunity not found');
  }

  await opp.deleteOne();

  res.json({
    success: true,
    message: 'Opportunity deleted successfully',
  });
});
