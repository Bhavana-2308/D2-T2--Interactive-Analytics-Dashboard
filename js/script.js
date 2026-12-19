"use strict";

/* =========================================================
   INSIGHTHUB — INTERACTIVE ANALYTICS DASHBOARD
   Pure Vanilla JavaScript | No external JS libraries
   ========================================================= */

/* ---------- Configuration ---------- */

const CONFIG = {
    currency: "INR",
    locale: "en-IN",
    chartDays: 7
};

const currencyFormatter = new Intl.NumberFormat(CONFIG.locale, {
    style: "currency",
    currency: CONFIG.currency,
    maximumFractionDigits: 0
});

const numberFormatter = new Intl.NumberFormat(CONFIG.locale);

const dateFormatter = new Intl.DateTimeFormat(CONFIG.locale, {
    day: "2-digit",
    month: "short",
    year: "numeric"
});

const shortDateFormatter = new Intl.DateTimeFormat(CONFIG.locale, {
    day: "2-digit",
    month: "short"
});

/* ---------- Sample transaction data ---------- */

/*
    Dates are generated relative to today so the dashboard
    remains current whenever the project is opened.

    Revenue is calculated only from completed transactions.
*/

function getDateDaysAgo(daysAgo) {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() - daysAgo);

    return date;
}

const transactions = [
    {
        id: "ORD-1001",
        customer: "Rahul Kumar",
        category: "Technology",
        date: getDateDaysAgo(0),
        amount: 12500,
        status: "Completed"
    },
    {
        id: "ORD-1002",
        customer: "Priya Sharma",
        category: "Fashion",
        date: getDateDaysAgo(1),
        amount: 4200,
        status: "Pending"
    },
    {
        id: "ORD-1003",
        customer: "Ananya Reddy",
        category: "Food",
        date: getDateDaysAgo(2),
        amount: 1800,
        status: "Completed"
    },
    {
        id: "ORD-1004",
        customer: "Arjun Rao",
        category: "Electronics",
        date: getDateDaysAgo(3),
        amount: 18900,
        status: "Completed"
    },
    {
        id: "ORD-1005",
        customer: "Sneha Patel",
        category: "Fashion",
        date: getDateDaysAgo(4),
        amount: 3500,
        status: "Cancelled"
    },
    {
        id: "ORD-1006",
        customer: "Kiran Kumar",
        category: "Technology",
        date: getDateDaysAgo(5),
        amount: 9200,
        status: "Completed"
    },
    {
        id: "ORD-1007",
        customer: "Pooja Reddy",
        category: "Food",
        date: getDateDaysAgo(6),
        amount: 2400,
        status: "Pending"
    },
    {
        id: "ORD-1008",
        customer: "Rohit Verma",
        category: "Electronics",
        date: getDateDaysAgo(7),
        amount: 15600,
        status: "Completed"
    },
    {
        id: "ORD-1009",
        customer: "Divya Sharma",
        category: "Fashion",
        date: getDateDaysAgo(8),
        amount: 5100,
        status: "Completed"
    },
    {
        id: "ORD-1010",
        customer: "Sai Teja",
        category: "Technology",
        date: getDateDaysAgo(9),
        amount: 11200,
        status: "Pending"
    },
    {
        id: "ORD-1011",
        customer: "Harika Reddy",
        category: "Food",
        date: getDateDaysAgo(10),
        amount: 3200,
        status: "Completed"
    },
    {
        id: "ORD-1012",
        customer: "Naveen Kumar",
        category: "Electronics",
        date: getDateDaysAgo(11),
        amount: 14500,
        status: "Cancelled"
    }
];

/* ---------- Application state ---------- */

const state = {
    search: "",
    category: "all",
    status: "all",
    sort: "newest"
};

/* ---------- DOM references ---------- */

const elements = {
    currentDate: document.getElementById("currentDate"),
    currentYear: document.getElementById("currentYear"),

    totalRevenue: document.getElementById("totalRevenue"),
    totalOrders: document.getElementById("totalOrders"),
    completedOrders: document.getElementById("completedOrders"),
    pendingOrders: document.getElementById("pendingOrders"),

    chartRevenue: document.getElementById("chartRevenue"),
    revenueChart: document.getElementById("revenueChart"),
    chartNote: document.getElementById("chartNote"),

    summaryTotal: document.getElementById("summaryTotal"),
    orderSummary: document.getElementById("orderSummary"),

    categoryBreakdown: document.getElementById("categoryBreakdown"),
    insightTitle: document.getElementById("insightTitle"),
    insightText: document.getElementById("insightText"),

    searchInput: document.getElementById("searchInput"),
    categoryFilter: document.getElementById("categoryFilter"),
    statusFilter: document.getElementById("statusFilter"),
    sortFilter: document.getElementById("sortFilter"),
    resetFilters: document.getElementById("resetFilters"),
    emptyResetButton: document.getElementById("emptyResetButton"),

    transactionBody: document.getElementById("transactionBody"),
    emptyState: document.getElementById("emptyState"),
    recordCount: document.getElementById("recordCount"),
    tableInfo: document.getElementById("tableInfo"),

    exportButton: document.getElementById("exportButton"),

    sidebar: document.getElementById("sidebar"),
    menuToggle: document.getElementById("menuToggle"),
    sidebarOverlay: document.getElementById("sidebarOverlay")
};

/* ---------- Utility functions ---------- */

function formatCurrency(amount) {
    return currencyFormatter.format(amount);
}

function formatNumber(number) {
    return numberFormatter.format(number);
}

function formatDate(date) {
    return dateFormatter.format(date);
}

function formatShortDate(date) {
    return shortDateFormatter.format(date);
}

function getInitials(name) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part.charAt(0).toUpperCase())
        .join("");
}

function createElement(tagName, className, text) {
    const element = document.createElement(tagName);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

function getDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getTodayDate() {
    const today = new Date();

    return new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );
}

/* ---------- Filter and sorting logic ---------- */

function getFilteredTransactions() {
    const searchTerm = state.search.trim().toLowerCase();

    const filteredRecords = transactions.filter(transaction => {
        const matchesSearch =
            transaction.customer.toLowerCase().includes(searchTerm) ||
            transaction.id.toLowerCase().includes(searchTerm);

        const matchesCategory =
            state.category === "all" ||
            transaction.category === state.category;

        const matchesStatus =
            state.status === "all" ||
            transaction.status === state.status;

        return matchesSearch && matchesCategory && matchesStatus;
    });

    return sortTransactions(filteredRecords);
}

function sortTransactions(records) {
    const sortedRecords = [...records];

    switch (state.sort) {
        case "oldest":
            sortedRecords.sort((a, b) => a.date - b.date);
            break;

        case "highest":
            sortedRecords.sort((a, b) => b.amount - a.amount);
            break;

        case "lowest":
            sortedRecords.sort((a, b) => a.amount - b.amount);
            break;

        case "newest":
        default:
            sortedRecords.sort((a, b) => b.date - a.date);
            break;
    }

    return sortedRecords;
}

/* ---------- Dashboard rendering ---------- */

function renderDashboard(records) {
    renderStatistics(records);
    renderRevenueChart(records);
    renderOrderSummary(records);
    renderCategoryBreakdown(records);
    renderInsights(records);
    renderTransactions(records);
}

function renderStatistics(records) {
    const completed = records.filter(
        record => record.status === "Completed"
    );

    const pending = records.filter(
        record => record.status === "Pending"
    );

    const totalRevenue = completed.reduce(
        (total, record) => total + record.amount,
        0
    );

    elements.totalRevenue.textContent = formatCurrency(totalRevenue);
    elements.totalOrders.textContent = formatNumber(records.length);
    elements.completedOrders.textContent = formatNumber(completed.length);
    elements.pendingOrders.textContent = formatNumber(pending.length);
}

/* ---------- Revenue chart ---------- */

function renderRevenueChart(records) {
    const completedRecords = records.filter(
        record => record.status === "Completed"
    );

    const today = getTodayDate();

    const chartData = [];

    for (let offset = CONFIG.chartDays - 1; offset >= 0; offset--) {
        const date = new Date(today);
        date.setDate(today.getDate() - offset);

        const dateKey = getDateKey(date);

        const dailyRevenue = completedRecords
            .filter(record => getDateKey(record.date) === dateKey)
            .reduce((total, record) => total + record.amount, 0);

        chartData.push({
            date,
            revenue: dailyRevenue
        });
    }

    const totalRevenue = chartData.reduce(
        (total, item) => total + item.revenue,
        0
    );

    elements.chartRevenue.textContent = formatCurrency(totalRevenue);
    elements.revenueChart.replaceChildren();

    const highestRevenue = Math.max(
        20000,
        ...chartData.map(item => item.revenue)
    );

    chartData.forEach(item => {
        const group = createElement("div", "chart-bar-group");

        const track = createElement("div", "chart-bar-track");
        const bar = createElement("div", "chart-bar");

        const percentage = (item.revenue / highestRevenue) * 100;

        bar.style.height = `${percentage}%`;

        const accessibleDate = formatDate(item.date);

        bar.setAttribute(
            "aria-label",
            `${accessibleDate}: ${formatCurrency(item.revenue)}`
        );

        track.appendChild(bar);

        const label = createElement(
            "span",
            "chart-bar-label",
            formatShortDate(item.date)
        );

        group.append(track, label);
        elements.revenueChart.appendChild(group);
    });

    elements.chartNote.textContent =
        "Daily revenue includes completed transactions only. Filters update this chart automatically.";
}

/* ---------- Order status summary ---------- */

function renderOrderSummary(records) {
    const statuses = [
        {
            name: "Completed",
            className: "completed"
        },
        {
            name: "Pending",
            className: "pending"
        },
        {
            name: "Cancelled",
            className: "cancelled"
        }
    ];

    elements.summaryTotal.textContent = formatNumber(records.length);
    elements.orderSummary.replaceChildren();

    statuses.forEach(status => {
        const count = records.filter(
            record => record.status === status.name
        ).length;

        const percentage = records.length
            ? (count / records.length) * 100
            : 0;

        const item = createElement("div", "summary-item");

        const top = createElement("div", "summary-item-top");

        const label = createElement("span", "summary-item-label");
        const dot = createElement("span", `summary-dot ${status.className}`);

        const labelText = createElement("span", "", status.name);
        label.append(dot, labelText);

        const value = createElement(
            "span",
            "summary-item-value",
            `${count} (${Math.round(percentage)}%)`
        );

        top.append(label, value);

        const track = createElement("div", "summary-track");
        const fill = createElement(
            "div",
            `summary-fill ${status.className}`
        );

        fill.style.width = `${percentage}%`;

        track.appendChild(fill);
        item.append(top, track);

        elements.orderSummary.appendChild(item);
    });
}

/* ---------- Category performance ---------- */

function renderCategoryBreakdown(records) {
    const completedRecords = records.filter(
        record => record.status === "Completed"
    );

    const categoryTotals = new Map();

    completedRecords.forEach(record => {
        const currentTotal = categoryTotals.get(record.category) || 0;

        categoryTotals.set(
            record.category,
            currentTotal + record.amount
        );
    });

    const sortedCategories = [...categoryTotals.entries()]
        .sort((a, b) => b[1] - a[1]);

    const highestTotal = Math.max(
        1,
        ...sortedCategories.map(([, amount]) => amount)
    );

    elements.categoryBreakdown.replaceChildren();

    if (sortedCategories.length === 0) {
        elements.categoryBreakdown.appendChild(
            createElement(
                "p",
                "chart-placeholder",
                "No completed transactions in this selection."
            )
        );

        return;
    }

    sortedCategories.forEach(([category, amount]) => {
        const item = createElement("div", "category-item");

        const top = createElement("div", "category-item-top");

        const name = createElement(
            "span",
            "category-name",
            category
        );

        const value = createElement(
            "span",
            "category-amount",
            formatCurrency(amount)
        );

        top.append(name, value);

        const track = createElement("div", "category-track");
        const fill = createElement("div", "category-fill");

        fill.style.width = `${(amount / highestTotal) * 100}%`;

        track.appendChild(fill);
        item.append(top, track);

        elements.categoryBreakdown.appendChild(item);
    });
}

/* ---------- Dashboard insights ---------- */

function renderInsights(records) {
    const completedRecords = records.filter(
        record => record.status === "Completed"
    );

    const revenue = completedRecords.reduce(
        (total, record) => total + record.amount,
        0
    );

    const averageOrderValue = completedRecords.length
        ? revenue / completedRecords.length
        : 0;

    const categoryTotals = new Map();

    completedRecords.forEach(record => {
        categoryTotals.set(
            record.category,
            (categoryTotals.get(record.category) || 0) + record.amount
        );
    });

    const topCategory = [...categoryTotals.entries()]
        .sort((a, b) => b[1] - a[1])[0];

    if (records.length === 0) {
        elements.insightTitle.textContent = "No matching records";
        elements.insightText.textContent =
            "Adjust your search or filters to view transaction insights.";

        return;
    }

    if (completedRecords.length === 0) {
        elements.insightTitle.textContent = "No completed revenue";
        elements.insightText.textContent =
            "There are no completed transactions in the current selection. Revenue insights will appear when completed records are available.";

        return;
    }

    elements.insightTitle.textContent = topCategory
        ? `${topCategory[0]} leads in revenue`
        : "Revenue overview";

    const categoryMessage = topCategory
        ? `${topCategory[0]} contributes ${formatCurrency(topCategory[1])} in completed revenue.`
        : "";

    elements.insightText.textContent =
        `${categoryMessage} The average completed transaction value is ${formatCurrency(averageOrderValue)}.`;
}

/* ---------- Transaction table ---------- */

function renderTransactions(records) {
    elements.transactionBody.replaceChildren();

    records.forEach(record => {
        const row = document.createElement("tr");

        const orderCell = createElement("td");
        const orderId = createElement("span", "order-id", record.id);
        orderCell.appendChild(orderId);

        const customerCell = createElement("td");
        const customerWrapper = createElement("div", "customer-cell");

        const avatar = createElement(
            "span",
            "customer-avatar",
            getInitials(record.customer)
        );

        const customerName = createElement(
            "span",
            "",
            record.customer
        );

        customerWrapper.append(avatar, customerName);
        customerCell.appendChild(customerWrapper);

        const categoryCell = createElement("td");
        categoryCell.appendChild(
            createElement("span", "category-tag", record.category)
        );

        const dateCell = createElement(
            "td",
            "",
            formatDate(record.date)
        );

        const amountCell = createElement(
            "td",
            "amount-cell",
            formatCurrency(record.amount)
        );

        const statusCell = createElement("td");

        const statusClass = record.status.toLowerCase();

        statusCell.appendChild(
            createElement(
                "span",
                `status-badge ${statusClass}`,
                record.status
            )
        );

        row.append(
            orderCell,
            customerCell,
            categoryCell,
            dateCell,
            amountCell,
            statusCell
        );

        elements.transactionBody.appendChild(row);
    });

    const count = records.length;
    const label = count === 1 ? "record" : "records";

    elements.recordCount.textContent = `Showing ${count} ${label}`;

    elements.tableInfo.textContent = count
        ? `Displaying ${count} matching transaction ${label}.`
        : "No matching transaction records.";

    elements.emptyState.hidden = count !== 0;
}

/* ---------- Filter updates ---------- */

function updateDashboard() {
    const filteredRecords = getFilteredTransactions();

    renderDashboard(filteredRecords);
}

function handleSearch(event) {
    state.search = event.target.value;
    updateDashboard();
}

function handleCategoryFilter(event) {
    state.category = event.target.value;
    updateDashboard();
}

function handleStatusFilter(event) {
    state.status = event.target.value;
    updateDashboard();
}

function handleSortFilter(event) {
    state.sort = event.target.value;
    updateDashboard();
}

function resetAllFilters() {
    state.search = "";
    state.category = "all";
    state.status = "all";
    state.sort = "newest";

    elements.searchInput.value = "";
    elements.categoryFilter.value = "all";
    elements.statusFilter.value = "all";
    elements.sortFilter.value = "newest";

    updateDashboard();
}

/* ---------- CSV export ---------- */

function escapeCSVValue(value) {
    const safeValue = String(value).replace(/"/g, '""');

    return `"${safeValue}"`;
}

function exportTransactions() {
    const records = getFilteredTransactions();

    if (records.length === 0) {
        window.alert("There are no transaction records to export.");
        return;
    }

    const headers = [
        "Order ID",
        "Customer",
        "Category",
        "Date",
        "Amount",
        "Status"
    ];

    const rows = records.map(record => [
        record.id,
        record.customer,
        record.category,
        getDateKey(record.date),
        record.amount,
        record.status
    ]);

    const csvContent = [
        headers.map(escapeCSVValue).join(","),
        ...rows.map(row => row.map(escapeCSVValue).join(","))
    ].join("\n");

    const csvBlob = new Blob(
        ["\uFEFF", csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const downloadUrl = URL.createObjectURL(csvBlob);
    const downloadLink = document.createElement("a");

    downloadLink.href = downloadUrl;
    downloadLink.download = "insighthub-transactions.csv";

    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    URL.revokeObjectURL(downloadUrl);
}

/* ---------- Sidebar navigation ---------- */

function setActiveNavigation(sectionId) {
    const navigationLinks = document.querySelectorAll(".nav-link");

    navigationLinks.forEach(link => {
        const isActive = link.dataset.section === sectionId;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

function initializeSectionNavigation() {
    const sections = document.querySelectorAll(".page-section");

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver(
        entries => {
            const visibleSections = entries
                .filter(entry => entry.isIntersecting)
                .sort(
                    (a, b) =>
                        b.intersectionRatio - a.intersectionRatio
                );

            if (visibleSections.length > 0) {
                setActiveNavigation(visibleSections[0].target.id);
            }
        },
        {
            root: null,
            rootMargin: "-15% 0px -65% 0px",
            threshold: [0, 0.2, 0.5, 1]
        }
    );

    sections.forEach(section => observer.observe(section));
}

/* ---------- Mobile sidebar ---------- */

function openSidebar() {
    elements.sidebar.classList.add("is-open");
    elements.sidebarOverlay.hidden = false;

    elements.menuToggle.setAttribute("aria-expanded", "true");
    elements.menuToggle.setAttribute("aria-label", "Close navigation menu");

    document.body.style.overflow = "hidden";
}

function closeSidebar() {
    elements.sidebar.classList.remove("is-open");
    elements.sidebarOverlay.hidden = true;

    elements.menuToggle.setAttribute("aria-expanded", "false");
    elements.menuToggle.setAttribute("aria-label", "Open navigation menu");

    document.body.style.overflow = "";
}

function toggleSidebar() {
    const isOpen = elements.sidebar.classList.contains("is-open");

    if (isOpen) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

function initializeSidebar() {
    elements.menuToggle.addEventListener("click", toggleSidebar);

    elements.sidebarOverlay.addEventListener("click", closeSidebar);

    elements.sidebar.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", closeSidebar);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeSidebar();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            closeSidebar();
        }
    });
}

/* ---------- Date and footer ---------- */

function initializeDate() {
    const today = new Date();

    elements.currentDate.textContent = new Intl.DateTimeFormat(
        CONFIG.locale,
        {
            weekday: "short",
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    ).format(today);

    elements.currentYear.textContent = today.getFullYear();
}

/* ---------- Event listeners ---------- */

function initializeEventListeners() {
    elements.searchInput.addEventListener("input", handleSearch);

    elements.categoryFilter.addEventListener(
        "change",
        handleCategoryFilter
    );

    elements.statusFilter.addEventListener(
        "change",
        handleStatusFilter
    );

    elements.sortFilter.addEventListener(
        "change",
        handleSortFilter
    );

    elements.resetFilters.addEventListener(
        "click",
        resetAllFilters
    );

    elements.emptyResetButton.addEventListener(
        "click",
        resetAllFilters
    );

    elements.exportButton.addEventListener(
        "click",
        exportTransactions
    );
}

/* ---------- Application initialization ---------- */

function initializeDashboard() {
    initializeDate();
    initializeEventListeners();
    initializeSidebar();
    initializeSectionNavigation();

    updateDashboard();

    console.info("InsightHub dashboard initialized successfully.");
}

/* Start the application after the HTML has loaded. */
initializeDashboard();