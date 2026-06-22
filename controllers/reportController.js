const Expense = require("../models/Expense");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");
const { chromium } = require("playwright");

const generateExpensePDF = async (req, res) => {
    try {
        const expenses = await Expense.find({
            userId: req.user._id
        }).lean();

        const formattedExpenses = expenses.map(expense => ({
    ...expense,
    date: new Date(expense.date).toISOString().split("T")[0]
}));
        const totalExpense = expenses.reduce(
            (acc, item) => acc + item.amount,
            0
        );

        const templatePath = path.join(
            __dirname,
            "../templates/expenseReport.hbs"
        );

        const templateHtml = fs.readFileSync(templatePath, "utf8");
        const template = handlebars.compile(templateHtml);

        const html = template({
    expenses: formattedExpenses,
    totalExpense
});

        const browser = await chromium.launch();
        const page = await browser.newPage();

        await page.setContent(html);

        const pdfBuffer = await page.pdf({
            format: "A4"
        });

        await browser.close();

        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": "attachment; filename=expense-report.pdf"
        });

        res.send(pdfBuffer);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { generateExpensePDF };