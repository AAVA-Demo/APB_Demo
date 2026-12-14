/**
 * Dashboard Controller
 * @author: Senior UI Engineer
 * @description: Controller for the main dashboard view. Handles all business logic.
 */
angular.module('creditCardDashboardApp').controller('DashboardController', ['$scope', 'DataService', '$timeout', function($scope, DataService, $timeout) {
    'use strict';

    // --- INITIALIZATION ---
    function init() {
        $scope.loading = true;
        $scope.darkMode = false;

        // Simulate API call latency
        $timeout(function() {
            $scope.creditCards = DataService.getCreditCards();
            $scope.transactions = DataService.getTransactions();
            
            // Process data for dashboard
            calculateMetrics();
            prepareCharts();

            $scope.loading = false;
        }, 1500);

        // Chart.js global options
        $scope.chartOptions = getChartOptions(false);
    }

    // --- DATA PROCESSING & METRICS ---
    function calculateMetrics() {
        // This would be more dynamic in a real app, but sufficient for this mock
        $scope.totalOutstanding = $scope.creditCards.reduce((sum, card) => sum + card.outstanding, 0);
        $scope.totalCreditLimit = $scope.creditCards.reduce((sum, card) => sum + card.creditLimit, 0);
        $scope.totalAvailableCredit = $scope.creditCards.reduce((sum, card) => sum + card.availableCredit, 0);
        calculateMonthlyForecast();
    }

    function calculateMonthlyForecast() {
        const today = new Date();
        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
        const dayOfMonth = today.getDate();

        const currentMonthTransactions = $scope.transactions.filter(t => new Date(t.date) >= startOfMonth);
        $scope.currentMonthSpend = currentMonthTransactions.reduce((sum, t) => sum + t.amount, 0);

        if (dayOfMonth > 0) {
            const dailyAverage = $scope.currentMonthSpend / dayOfMonth;
            $scope.monthlyForecast = dailyAverage * daysInMonth;
        } else {
            $scope.monthlyForecast = 0;
        }
    }

    // --- CHART PREPARATION ---
    function prepareCharts() {
        prepareMonthlySpendChart();
        prepareCategorySpendChart();
        prepareMerchantSpendChart();
    }

    function prepareMonthlySpendChart() {
        const monthlyData = {};
        const monthLabels = [];
        const today = new Date();

        // Initialize last 12 months
        for (let i = 11; i >= 0; i--) {
            const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
            const label = d.toLocaleString('default', { month: 'short' }) + ' ' + d.getFullYear().toString().slice(-2);
            monthLabels.push(label);
            monthlyData[label] = 0;
        }

        $scope.transactions.forEach(t => {
            const d = new Date(t.date);
            const label = d.toLocaleString('default', { month: 'short' }) + ' ' + d.getFullYear().toString().slice(-2);
            if (monthlyData.hasOwnProperty(label)) {
                monthlyData[label] += t.amount;
            }
        });

        $scope.monthlySpend = {
            labels: monthLabels,
            data: [Object.values(monthlyData)],
            series: ['Total Spend']
        };
    }

    function prepareCategorySpendChart() {
        const categoryData = {};
        $scope.transactions.forEach(t => {
            categoryData[t.category] = (categoryData[t.category] || 0) + t.amount;
        });

        const sortedCategories = Object.entries(categoryData).sort(([,a],[,b]) => b-a);
        
        $scope.categorySpend = {
            labels: sortedCategories.map(c => c[0]),
            data: sortedCategories.map(c => c[1].toFixed(2))
        };
    }

    function prepareMerchantSpendChart() {
        const merchantData = {};
        $scope.transactions.forEach(t => {
            merchantData[t.merchant] = (merchantData[t.merchant] || 0) + t.amount;
        });

        const sortedMerchants = Object.entries(merchantData).sort(([,a],[,b]) => b-a).slice(0, 5); // Top 5

        $scope.merchantSpend = {
            labels: sortedMerchants.map(m => m[0]),
            data: [sortedMerchants.map(m => m[1].toFixed(2))],
            series: ['Top 5 Merchants']
        };
    }

    // --- UI & INTERACTIVITY ---
    $scope.sortKey = 'date';
    $scope.reverseSort = true;

    $scope.sort = function(key) {
        $scope.sortKey = key;
        $scope.reverseSort = !$scope.reverseSort;
    };

    $scope.getSortIcon = function(key) {
        if ($scope.sortKey === key) {
            return $scope.reverseSort ? 'fa-sort-down' : 'fa-sort-up';
        }
        return 'fa-sort';
    };

    $scope.getCategoryClass = function(category) {
        return 'category-' + category.toLowerCase().replace(' ', '-');
    };

    $scope.toggleDarkMode = function() {
        // This is already handled by ng-model, but we can update charts here
        const isDark = $scope.darkMode;
        const newOptions = getChartOptions(isDark);
        // This is a bit of a hack for angular-chart.js to notice options change
        $scope.chartOptions = newOptions;
    };

    function getChartOptions(isDark) {
        const color = isDark ? '#e0e0e0' : '#666';
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: color } }
            },
            scales: {
                yAxes: [{
                    ticks: { fontColor: color },
                    gridLines: { color: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' }
                }],
                xAxes: [{
                    ticks: { fontColor: color },
                    gridLines: { color: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)' }
                }]
            }
        };
    }

    // --- MODAL LOGIC ---
    let transactionModal = null;
    $scope.showTransactionDetails = function(transaction) {
        $scope.selectedTransaction = transaction;
        if (!transactionModal) {
            transactionModal = new bootstrap.Modal(document.getElementById('transactionModal'));
        }
        transactionModal.show();
    };

    $scope.getCardById = function(cardId) {
        return $scope.creditCards.find(c => c.id === cardId) || {};
    };

    // --- CSV EXPORT ---
    $scope.exportToCsv = function() {
        const headers = ['ID', 'Date', 'Merchant', 'Amount', 'Category', 'CardID'];
        const csvRows = [headers.join(',')];

        const filteredTransactions = $scope.transactions.filter(t => !$scope.transactionFilter || JSON.stringify(t).toLowerCase().includes($scope.transactionFilter.toLowerCase()));

        filteredTransactions.forEach(t => {
            const row = [t.id, t.date, `\"${t.merchant}\"`, t.amount, t.category, t.cardId];
            csvRows.push(row.join(','));
        });

        const csvString = csvRows.join('\n');
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });

        const link = document.createElement('a');
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', 'transactions.csv');
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    // --- RUN INITIALIZATION ---
    init();
}]);
