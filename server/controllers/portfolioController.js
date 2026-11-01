import { generateStudentPortfolioService } from '../services/portfolioService.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Get logged in student's verified digital portfolio
// @route   GET /api/v1/portfolio/me
// @access  Private (Student)
export const getMyPortfolio = asyncHandler(async (req, res) => {
  const portfolioData = await generateStudentPortfolioService(req.user._id);

  res.json({
    success: true,
    data: portfolioData,
  });
});

// @desc    Get public/verified portfolio by student ID
// @route   GET /api/v1/portfolio/student/:id
// @access  Public
export const getPortfolioByStudentId = asyncHandler(async (req, res) => {
  const portfolioData = await generateStudentPortfolioService(req.params.id);

  res.json({
    success: true,
    data: portfolioData,
  });
});
