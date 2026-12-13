(function() {
  'use strict';
  angular.module('creditCardApp').controller('analyticsController', ['$scope', 'transactionService', function($scope, transactionService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    $scope.categoryData = [];
    $scope.chartLabels = [];
    $scope.chartData = [];
    $scope.chartColors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
    $scope.selectedCategory = null;
    $scope.categoryTransactions = [];

    init();

    function init() {
      transactionService.getCategorizedTransactions()
        .then(transactions => {
          const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
          const categoryMap = {};
          categories.forEach(cat => {
            categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0, transactions: [] };
          });
          let grandTotal = 0;
          transactions.forEach(txn => {
            const cat = txn.category || 'Miscellaneous';
            if (categoryMap[cat]) {
              categoryMap[cat].totalAmount += txn.amount || 0;
              categoryMap[cat].transactionCount++;
              categoryMap[cat].transactions.push(txn);
              grandTotal += txn.amount || 0;
            }
          });
          categories.forEach(cat => {
            if (grandTotal > 0) {
              categoryMap[cat].percentage = ((categoryMap[cat].totalAmount / grandTotal) * 100).toFixed(2);
            }
          });
          $scope.categoryData = categories.map(cat => categoryMap[cat]);
          $scope.chartLabels = categories;
          $scope.chartData = categories.map(cat => categoryMap[cat].totalAmount);
          vm.loading = false;
        })
        .catch(error => {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
          console.error('Analytics error:', error);
        });
    }

    $scope.selectCategory = function(category) {
      $scope.selectedCategory = category;
      $scope.categoryTransactions = category.transactions || [];
    };

    $scope.closeDetail = function() {
      $scope.selectedCategory = null;
      $scope.categoryTransactions = [];
    };
  }]);
})();