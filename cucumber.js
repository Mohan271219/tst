module.exports = {
    default: {
        require: ["tests/stepdef/*.step.js",
            "tests/support/execution.js",
            "tests/support/hooks.js"
        ],
        paths: ["tests/features/*.feature"],
        publishQuiet: true,
        format: [
            "progress",
            "json:reports/cucumber_report.json"
        ]
    }
};