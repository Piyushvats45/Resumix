const pdfParse = require("pdf-parse")
const { generateInterviewReport, generateResumePdf } = require("../services/ai")
const interviewReportModel = require("../models/interviewReport.Model")

/**
 * - user Generate report controller
 * - POST /api/interview/
 */
async function generateInterviewReportController(req, res) {

    try {

        const { selfDescription, jobDescription } = req.body

        let resumeText = ""

        // If resume uploaded
        if (req.file) {

            const pdfData = await pdfParse(req.file.buffer)
            resumeText = pdfData.text
        }

        if (!resumeText && !selfDescription) {
            return res.status(400).json({
                message: "Either resume or self description is required."
            })
        }

        const interViewReportByAi = await generateInterviewReport({
            resume: resumeText,
            selfDescription,
            jobDescription
        })

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeText,
            selfDescription,
            jobDescription,
            ...interViewReportByAi
        })

        res.status(201).json({
            message: "Interview report generated successfully.",
            interviewReport
        })

    } catch (error) {

        console.error("Interview generation error:", error)
        res.status(500).json({
            message: error.message
        })
    }
}

/**
 * GET /api/interview/report/:interviewId
 * get interview report by interviewId controller.
 */
async function getInterviewReportById(req,res) {
    const { interviewId } = req.params

    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}

/**
 * GET /api/interview/
 * get all interview reports of logged in user controller.
 */
async function getAllInterviewReports(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}

/**
 * GET /api/interview/resume/pdf
 * generate resume controller
 */
async function generateResumePdfController(req, res){
    const { interviewReportId } = req.params

    const interviewReport = await interviewReportModel.findById(interviewReportId)

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport

    const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}


module.exports = {
    generateInterviewReportController,
    getInterviewReportById,
    getAllInterviewReports,
    generateResumePdfController
}