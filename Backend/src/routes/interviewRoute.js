const express = require("express")
const authMiddleware = require("../middlewares/authMiddleware")
const upload = require("../middlewares/fileMiddleware")
const {generateInterviewReportController, getInterviewReportById, getAllInterviewReports, generateResumePdfController } = require("../controllers/interviewController")

const interviewRouter = express.Router()

/**
 * POST /api/interview/
 * generate new interview report on the basis of user self description,resume pdf and job description.
 */
interviewRouter.post('/', authMiddleware.authUser,upload.single("resume"), generateInterviewReportController)

/**
 * GET /api/interview/report/:interviewId
 * get interview report by interviewId.
 */
interviewRouter.get('/report/:interviewId', authMiddleware.authUser,getInterviewReportById)

/**
 * GET /api/interview/
 * get all interview reports of logged in user.
 */
interviewRouter.get('/', authMiddleware.authUser, getAllInterviewReports)

/**
 * @route GET /api/interview/resume/pdf
 * @description generate resume pdf on the basis of user self description, resume content and job description.
 * @access private
 */
interviewRouter.post("/resume/pdf/:interviewReportId", authMiddleware.authUser, generateResumePdfController)

module.exports = interviewRouter