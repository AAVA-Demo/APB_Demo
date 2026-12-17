/*
File: src/js/controllers/dashboardController.js
Description: AngularJS controller for the main dashboard view.
Author: Senior UI Engineer
Date: 2023-10-27
*/

(function() {
    'use strict';

    // 2. CONTROLLER
    // This controller orchestrates the view.
    // It uses Dependency Injection to get the 'dataService'.
    // It fetches data, performs calculations, and exposes data and functions to the view ($scope).

    angular
        .module('creditCardDashboardApp')
        .controller('DashboardController', DashboardController);

    DashboardController.$inject = ['$scope', 'dataService', '$timeout'];

    function DashboardController($scope, dataService, $timeout) {
        
        // --- INITIALIZATION ---
        $scope.loading = true;
        $scope.cards = [];
        $scope.transactions = [];
        $scope.sortKey = 'date';
        $scope.reverse = true;
        $scope.darkMode = false;
        var transactionModal;

        // Chart.js global options
        $scope.chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            legend: { display: true }
        };

        // Initialize the controller
        function init() {
            // Use a promise-based approach to load data
            dataService.getCards().then(function(cards) {
                $scope.cards = cards;
            });

            dataService.getTransactions().then(function(transactions) {
                $scope.transactions = transactions;
                // Once data is loaded, perform all calculations
                processDashboardData();
                $scope.loading = false;
            });
            
            // Initialize Bootstrap modal after view is rendered
            $timeout(function() {
                var modalEl = document.getElementById('transactionModal');
                if (modalEl) {
                    transactionModal = new bootstrap.Modal(modalEl);
                }
            });
        }

        // --- DATA PROCESSING & CALCULATIONS ---
        function processDashboardData() {
            calculateMonthlySpend();
            calculateCategorySpend();
            calculateTopMerchants();
            calculateMonthlyForecast();
        }

        function calculateMonthlySpend() {
            var monthlyData = Array(12).fill(0);
            var monthLabels = [];
            var today = new Date();

            for (var i = 11; i >= 0; i--) {
                var d = new Date(today.getFullYear(), today.getMonth() - i, 1);
                monthLabels.push(d.toLocaleString('default', { month: 'short' }) + ' ' + d.getFullYear().toString().substr(-2));
            }

            $scope.transactions.forEach(function(tx) {
                var txDate = new Date(tx.date);
                var monthDiff = (today.getFullYear() - txDate.getFullYear()) * 12 + (today.getMonth() - txDate.getMonth());
                if (monthDiff >= 0 && monthDiff < 12) {
                    monthlyData[11 - monthDiff] += tx.amount;
                }
            });

            $scope.monthlySpend = {
                labels: monthLabels,
                data: [monthlyData.map(a => a.toFixed(2))],
                series: ['Total Spend']
            };
        }

        function calculateCategorySpend() {
            var categoryMap = {};
            $scope.transactions.forEach(function(tx) {
                categoryMap[tx.category] = (categoryMap[tx.category] || 0) + tx.amount;
            });

            var sortedCategories = Object.entries(categoryMap)
                .sort(([,a],[,b]) => b-a)
                .slice(0, 5);

            $scope.categorySpend = {
                labels: sortedCategories.map(c => c[0]),
                data: sortedCategories.map(c => c[1].toFixed(2))
            };
        }

        function calculateTopMerchants() {
            var merchantMap = {};
            $scope.transactions.forEach(function(tx) {
                merchantMap[tx.merchant] = (merchantMap[tx.merchant] || 0) + tx.amount;
            });

            $scope.topMerchants = Object.entries(merchantMap)
                .sort(([,a],[,b]) => b-a)
                .slice(0, 5)
                .map(([merchant, amount]) => ({ merchant, amount }));
        }

        function calculateMonthlyForecast() {
            var today = new Date();
            var daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
            var currentDay = today.getDate();

            var currentMonthSpend = $scope.transactions
                .filter(function(tx) {
                    var txDate = new Date(tx.date);
                    return txDate.getFullYear() === today.getFullYear() && txDate.getMonth() === today.getMonth();
                })
                .reduce((sum, tx) => sum + tx.amount, 0);

            if (currentDay > 0 && currentMonthSpend > 0) {
                var dailyAvg = currentMonthSpend / currentDay;
                $scope.monthlyForecast = dailyAvg * daysInMonth;
            } else {
                $scope.monthlyForecast = 0;
            }
        }

        // --- VIEW-BOUND FUNCTIONS ---

        $scope.sort = function(key) {
            $scope.sortKey = key;
            $scope.reverse = !$scope.reverse;
        };

        $scope.getCardName = function(cardId) {
            var card = $scope.cards.find(c => c.id === cardId);
            return card ? card.cardName : 'Unknown';
        };

        $scope.showTransactionDetails = function(transaction) {
            $scope.selectedTransaction = transaction;
            if (transactionModal) {
                transactionModal.show();
            }
        };

        $scope.exportToCsv = function() {
            var csvContent = "data:text/csv;charset=utf-8,";
            var headers = ["ID", "Date", "Merchant", "Amount", "Category", "Card", "Location"];
            csvContent += headers.join(",") + "\r\n";

            $scope.transactions.forEach(function(tx) {
                var row = [
                    tx.id,
                    tx.date,
                    '"' + tx.merchant + '"',
                    tx.amount,
                    tx.category,
                    $scope.getCardName(tx.cardId),
                    '"' + tx.location + '"'
                ];
                csvContent += row.join(",") + "\r\n";
            });

            var encodedUri = encodeURI(csvContent);
            var link = document.createElement("a");
            link.setAttribute("href", encodedUri);
            link.setAttribute("download", "transactions.csv");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        };

        $scope.toggleDarkMode = function() {
            // The ng-class on the body handles the class switching.
            // This function is for persisting the choice if needed (e.g., in localStorage).
            console.log('Dark Mode Toggled:', $scope.darkMode);
        };

        // --- START THE APPLICATION ---
        init();
    }
})();
