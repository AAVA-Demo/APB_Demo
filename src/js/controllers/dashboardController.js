/**
 * File: dashboardController.js
 * Description: Controller for the main dashboard view.
 * Author: Senior UI Engineer
 * Date: 2023-10-27
 */
angular.module('creditCardDashboardApp').controller('DashboardController', ['$scope', 'dataService', '$timeout', function($scope, dataService, $timeout) {

    // --- Scope Variable Initialization ---
    $scope.loading = true;
    $scope.creditCards = [];
    $scope.transactions = [];
    $scope.searchQuery = '';
    $scope.sortKey = 'date';
    $scope.reverse = true;
    $scope.selectedTransaction = null;
    $scope.darkMode = false;

    // Chart.js specific options
    $scope.chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        legend: {
            display: true,
            position: 'bottom',
        }
    };

    // --- Data Loading --- 
    function loadDashboardData() {
        $scope.loading = true;
        dataService.getCreditCards().then(function(cards) {
            $scope.creditCards = cards;
        });

        dataService.getTransactions().then(function(transactions) {
            $scope.transactions = transactions;
            // Once data is loaded, process it for charts and metrics
            processDashboardMetrics();
            $scope.loading = false;
        });
    }

    // --- Data Processing & Metrics Calculation ---
    function processDashboardMetrics() {
        calculateMonthlySpend();
        calculateCategorySpend();
        // Add other metric calculations here if needed
    }

    function calculateMonthlySpend() {
        const monthlyData = {};
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        
        // Initialize last 12 months
        for (let i = 11; i >= 0; i--) {
            let d = new Date();
            d.setMonth(d.getMonth() - i);
            const monthKey = `${d.getFullYear()}-${d.getMonth()}`;
            monthlyData[monthKey] = 0;
        }

        $scope.transactions.forEach(tx => {
            const txDate = new Date(tx.date);
            const monthKey = `${txDate.getFullYear()}-${txDate.getMonth()}`;
            if (monthlyData.hasOwnProperty(monthKey)) {
                monthlyData[monthKey] += tx.amount;
            }
        });

        const sortedKeys = Object.keys(monthlyData).sort();
        $scope.monthlySpend = {
            labels: sortedKeys.map(key => {
                const [year, month] = key.split('-');
                return `${monthNames[parseInt(month)]} ${year}`;
            }),
            data: [sortedKeys.map(key => monthlyData[key].toFixed(2))],
            series: ['Total Spend']
        };
    }

    function calculateCategorySpend() {
        const categoryData = {};
        $scope.transactions.forEach(tx => {
            if (!categoryData[tx.category]) {
                categoryData[tx.category] = 0;
            }
            categoryData[tx.category] += tx.amount;
        });

        $scope.categorySpend = {
            labels: Object.keys(categoryData),
            data: Object.values(categoryData).map(v => v.toFixed(2))
        };
    }

    // --- UI Interaction Functions ---

    // Sort table data
    $scope.sort = function(key) {
        $scope.sortKey = key;
        $scope.reverse = !$scope.reverse;
    };

    // Open transaction detail modal
    $scope.openTransactionModal = function(transaction) {
        $scope.selectedTransaction = transaction;
        var transactionModal = new bootstrap.Modal(document.getElementById('transactionModal'));
        transactionModal.show();
    };

    // Toggle dark mode
    $scope.toggleDarkMode = function() {
        // This function is handled by ng-model and ng-class
        // Logic can be added here if needed, e.g., saving preference to localStorage
    };

    // Export transactions to CSV
    $scope.exportToCsv = function() {
        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += "ID,Date,Merchant,Amount,Category,Card Name\r\n";

        $scope.transactions.forEach(tx => {
            const card = $scope.getCardById(tx.cardId);
            const row = [tx.id, tx.date, tx.merchant, tx.amount, tx.category, card.cardName].join(",");
            csvContent += row + "\r\n";
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "transactions.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // --- Utility Functions ---

    // Get card details by ID for display in the transaction list
    $scope.getCardById = function(cardId) {
        return $scope.creditCards.find(c => c.id === cardId) || {};
    };

    // Get a dynamic CSS class for category badges
    $scope.getCategoryClass = function(category) {
        if (!category) return 'bg-other';
        const formattedCategory = category.toLowerCase().replace(/\s+/g, '-');
        return `bg-${formattedCategory}`;
    };

    // --- Initial Load ---
    // Use $timeout to ensure the rest of the digest cycle completes before loading data
    $timeout(loadDashboardData);

}]);