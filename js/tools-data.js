
// =====================================
// TOOLSY - CENTRAL TOOLS DATABASE
// Exactly 50 Tools | 10 Categories
// =====================================

const toolsData = [

    // 1. Developer Tools - 8
    {
        id: "json-formatter",
        name: "JSON Formatter",
        category: "developer",
        description: "Format and validate JSON data."
    },
    {
        id: "sql-formatter",
        name: "SQL Formatter",
        category: "developer",
        description: "Format SQL queries for better readability."
    },
    {
        id: "html-formatter",
        name: "HTML Formatter",
        category: "developer",
        description: "Beautify and organize HTML code."
    },
    {
        id: "css-formatter",
        name: "CSS Formatter",
        category: "developer",
        description: "Format and clean CSS code."
    },
    {
        id: "javascript-formatter",
        name: "JavaScript Formatter",
        category: "developer",
        description: "Organize JavaScript code."
    },
    {
        id: "base64-converter",
        name: "Base64 Converter",
        category: "developer",
        description: "Encode and decode Base64 text."
    },
    {
        id: "url-encoder",
        name: "URL Encoder",
        category: "developer",
        description: "Encode and decode URL components."
    },
    {
        id: "hash-generator",
        name: "Hash Generator",
        category: "developer",
        description: "Generate secure hash values."
    },

    // 2. Data Analytics - 7
    {
        id: "csv-cleaner",
        name: "CSV Cleaner",
        category: "data-analytics",
        description: "Clean and organize CSV datasets."
    },
    {
        id: "duplicate-finder",
        name: "Duplicate Finder",
        category: "data-analytics",
        description: "Find duplicate records in your data."
    },
    {
        id: "data-validator",
        name: "Data Validator",
        category: "data-analytics",
        description: "Check data for missing or invalid values."
    },
    {
        id: "data-profiler",
        name: "Data Profiler",
        category: "data-analytics",
        description: "Understand columns and data distributions."
    },
    {
        id: "statistics-calculator",
        name: "Statistics Calculator",
        category: "data-analytics",
        description: "Calculate mean, median and standard deviation."
    },
    {
        id: "text-to-csv",
        name: "Text to CSV",
        category: "data-analytics",
        description: "Convert structured text into CSV format."
    },
    {
        id: "data-filter",
        name: "Data Filter",
        category: "data-analytics",
        description: "Filter dataset records using conditions."
    },

    // 3. Excel & Office - 6
    {
        id: "formula-helper",
        name: "Excel Formula Helper",
        category: "excel-office",
        description: "Explore common Excel formulas."
    },
    {
        id: "excel-column-converter",
        name: "Excel Column Converter",
        category: "excel-office",
        description: "Convert column numbers and letters."
    },
    {
        id: "text-to-excel",
        name: "Text to Excel",
        category: "excel-office",
        description: "Prepare text data for spreadsheets."
    },
    {
        id: "csv-to-excel",
        name: "CSV to Excel",
        category: "excel-office",
        description: "Convert CSV files into Excel workbooks."
    },
    {
        id: "excel-date-calculator",
        name: "Excel Date Calculator",
        category: "excel-office",
        description: "Calculate date differences and working days."
    },
    {
        id: "spreadsheet-cleaner",
        name: "Spreadsheet Cleaner",
        category: "excel-office",
        description: "Clean spreadsheet data and formatting."
    },

    // 4. PDF & Documents - 5
    {
        id: "pdf-merger",
        name: "PDF Merger",
        category: "pdf-documents",
        description: "Combine multiple PDF files."
    },
    {
        id: "pdf-splitter",
        name: "PDF Splitter",
        category: "pdf-documents",
        description: "Split PDF documents into separate files."
    },
    {
        id: "pdf-to-image",
        name: "PDF to Image",
        category: "pdf-documents",
        description: "Convert PDF pages into images."
    },
    {
        id: "image-to-pdf",
        name: "Image to PDF",
        category: "pdf-documents",
        description: "Create PDF documents from images."
    },
    {
        id: "document-word-counter",
        name: "Document Word Counter",
        category: "pdf-documents",
        description: "Count words in document text."
    },

    // 5. Image Tools - 4
    {
        id: "image-compressor",
        name: "Image Compressor",
        category: "image-tools",
        description: "Reduce image file sizes."
    },
    {
        id: "image-resizer",
        name: "Image Resizer",
        category: "image-tools",
        description: "Resize images to custom dimensions."
    },
    {
        id: "image-format-converter",
        name: "Image Format Converter",
        category: "image-tools",
        description: "Convert images between supported formats."
    },
    {
        id: "color-picker",
        name: "Color Picker",
        category: "image-tools",
        description: "Pick colors and get HEX and RGB values."
    },

    // 6. HR & Management - 5
    {
        id: "salary-calculator",
        name: "Salary Calculator",
        category: "hr-management",
        description: "Calculate salary components and deductions."
    },
    {
        id: "leave-calculator",
        name: "Leave Calculator",
        category: "hr-management",
        description: "Calculate leave balances and usage."
    },
    {
        id: "notice-period-calculator",
        name: "Notice Period Calculator",
        category: "hr-management",
        description: "Calculate notice period end dates."
    },
    {
        id: "employee-record-organizer",
        name: "Employee Record Organizer",
        category: "hr-management",
        description: "Organize employee records locally."
    },
    {
        id: "work-hours-calculator",
        name: "Work Hours Calculator",
        category: "hr-management",
        description: "Calculate daily and weekly work hours."
    },

    // 7. Finance Tools - 5
    {
        id: "emi-calculator",
        name: "EMI Calculator",
        category: "finance",
        description: "Estimate monthly loan payments."
    },
    {
        id: "gst-calculator",
        name: "GST Calculator",
        category: "finance",
        description: "Calculate GST amounts and totals."
    },
    {
        id: "discount-calculator",
        name: "Discount Calculator",
        category: "finance",
        description: "Calculate discounts and final prices."
    },
    {
        id: "expense-tracker",
        name: "Expense Tracker",
        category: "finance",
        description: "Track personal expenses locally."
    },
    {
        id: "profit-margin-calculator",
        name: "Profit Margin Calculator",
        category: "finance",
        description: "Calculate profit and margin percentages."
    },

    // 8. Project Management - 4
    {
        id: "task-planner",
        name: "Task Planner",
        category: "project-management",
        description: "Create and organize project tasks."
    },
    {
        id: "deadline-calculator",
        name: "Deadline Calculator",
        category: "project-management",
        description: "Calculate project deadlines."
    },
    {
        id: "project-progress-calculator",
        name: "Project Progress Calculator",
        category: "project-management",
        description: "Calculate project completion percentages."
    },
    {
        id: "meeting-planner",
        name: "Meeting Planner",
        category: "project-management",
        description: "Organize meeting details and agendas."
    },

    // 9. Text & Writing - 3
    {
        id: "word-counter",
        name: "Word Counter",
        category: "text-writing",
        description: "Count words, characters and sentences."
    },
    {
        id: "text-case-converter",
        name: "Text Case Converter",
        category: "text-writing",
        description: "Convert text between different letter cases."
    },
    {
        id: "text-compare",
        name: "Text Compare",
        category: "text-writing",
        description: "Compare two text inputs."
    },

    // 10. General Utilities - 3
    {
        id: "qr-generator",
        name: "QR Code Generator",
        category: "utilities",
        description: "Generate QR codes from text or URLs."
    },
    {
        id: "password-generator",
        name: "Password Generator",
        category: "utilities",
        description: "Generate random passwords."
    },
    {
        id: "unit-converter",
        name: "Unit Converter",
        category: "utilities",
        description: "Convert common measurement units."
    }

];

// Export for use in browser scripts
window.toolsData = toolsData;
