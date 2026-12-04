import { generateStudentPortfolioService } from '../services/portfolioService.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Get logged in student's verified digital portfolio
// @route   GET /api/v1/portfolio/me
// @access  Private (Student)
export const getMyPortfolio = asyncHandler(async (req, res) => {
  const portfolioData = await generateStudentPortfolioService(req.user._id, false);

  res.json({
    success: true,
    data: portfolioData,
  });
});

// @desc    Get public/verified portfolio by student ID
// @route   GET /api/v1/portfolio/student/:id
// @access  Public
export const getPortfolioByStudentId = asyncHandler(async (req, res) => {
  try {
    const portfolioData = await generateStudentPortfolioService(req.params.id, true);
    res.json({
      success: true,
      data: portfolioData,
    });
  } catch (err) {
    if (err.statusCode === 403) {
      res.status(403);
    } else if (err.message === 'Student record not found') {
      res.status(404);
    }
    throw err;
  }
});
