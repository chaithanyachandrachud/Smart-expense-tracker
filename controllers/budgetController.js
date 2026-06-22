const Budget = require("../models/Budget");
const Expense = require("../models/Expense");

// Set or update monthly budget for the user
const setBudget = async (req, res) => {
    try {
        const { monthlyBudget } = req.body;

        let budget = await Budget.findOne({
            userId: req.user._id
        });

        if (budget) {
            budget.monthlyBudget = monthlyBudget;
            await budget.save();
        } else {
            budget = await Budget.create({
                userId: req.user._id,
                monthlyBudget
            });
        }

        res.status(200).json({
            message: "Budget set successfully",
            budget
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
//check budget against expenses and return message if budget is exceeded or not
const checkBudget = async (req, res) => {
    try {
        const budget = await Budget.findOne({
            userId: req.user._id
        });

        if (!budget) {
            return res.status(404).json({
                message: "No budget found"
            });
        }

        const expenses = await Expense.find({
            userId: req.user._id
        });

        const totalExpense = expenses.reduce(
            (acc, item) => acc + item.amount,
            0
        );

        let message = "";

        if (totalExpense > budget.monthlyBudget) {
            message = "Warning! Budget exceeded";
        } else {
            message = "Budget is under control";
        }

        res.status(200).json({
            monthlyBudget: budget.monthlyBudget,
            totalExpense,
            message
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    setBudget,
    checkBudget
};