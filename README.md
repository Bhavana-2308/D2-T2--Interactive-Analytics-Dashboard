# D2-T2--Interactive-Analytics-Dashboard# InsightHub – Interactive Analytics Dashboard

InsightHub is a responsive and interactive analytics dashboard developed using HTML, CSS, and Vanilla JavaScript.

The dashboard allows users to explore transaction records through real-time searching, filtering, sorting, and dynamic data visualization.

## Features

- Professional and responsive dashboard interface.
- Dynamic revenue and order statistics.
- Real-time transaction search.
- Filter transactions by category.
- Filter transactions by status.
- Sort transactions by date and amount.
- Interactive revenue chart.
- Order status summary.
- Category-wise revenue analysis.
- Dynamic dashboard insights.
- Export filtered transaction records as CSV.
- Mobile-responsive navigation.
- Empty-state handling when no records match the filters.

## Technologies Used

- HTML5 – Page structure and semantic elements.
- CSS3 – Styling, layouts, animations, and responsive design.
- Vanilla JavaScript – Filtering, sorting, calculations, DOM manipulation, and chart generation.

No JavaScript frameworks or external JavaScript libraries are used.

## Project Structure

day-1-interactive-dashboard/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── README.md
└── .gitignore

## How to Run the Project

### Option 1: Open directly

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html`.
4. The dashboard will open in your browser.

### Option 2: Using Visual Studio Code

1. Open the project folder in Visual Studio Code.
2. Open `index.html`.
3. Start a local development server using a Live Server extension, if installed.
4. Open the local URL displayed by your development environment.

No npm installation or build process is required.

## How to Use

1. Open the dashboard.
2. View the revenue, orders, and status statistics.
3. Enter a customer name or order ID in the search field.
4. Select a category to filter transactions.
5. Select a status to narrow down the results.
6. Choose a sorting option to organize records.
7. Observe the dashboard statistics and charts update automatically.
8. Use Export CSV to download the currently filtered records.
9. Select Clear Filters to restore the original transaction list.

## Learning Outcomes

This project demonstrates:

- DOM manipulation.
- JavaScript arrays and objects.
- Array filtering and sorting.
- Event handling.
- Dynamic rendering.
- Data aggregation using `reduce()`.
- Working with dates.
- CSV generation and file downloads.
- Responsive web design.
- Basic dashboard data visualization.

## Data Information

The project uses sample transaction data stored in `js/script.js`.

All statistics, charts, and summaries are calculated dynamically from this dataset.

This is a frontend demonstration project and does not use a live database or backend API.

## GitHub

To publish this project:

1. Create a new repository on GitHub.
2. Open a terminal inside the project folder.
3. Run:

```bash
git init
git add .
git commit -m "Build InsightHub interactive analytics dashboard"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main