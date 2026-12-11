(function() {
  'use strict';
  angular.module('creditCardApp.analytics').controller('AnalyticsController', ['$scope', 'AnalyticsService', 'TransactionFactory', function($scope, AnalyticsService, TransactionFactory) {
    var vm = this;
    vm.loading = true;
    vm.error = null;
    vm.categoryChartData = null;
    vm.trendChartData = null;
    vm.selectedCategory = null;
    vm.filteredTransactions = [];
    vm.dateRange = {
      startDate: new Date(new Date().setFullYear(new Date().getFullYear() - 1)).toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0]
    };
    vm.categoryChartOptions = {
      responsive: true,
      maintainAspectRatio: true,
      legend: { position: 'right' },
      onClick: function(evt, items) {
        if (items.length > 0) {
          vm.onCategoryClick(items[0]);
        }
      }
    };
    vm.trendChartOptions = {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        yAxes: [{
          ticks: { beginAtZero: true }
        }]
      }
    };
    vm.onCategoryClick = function(item) {
      if (item && item._index !== undefined) {
        var category = vm.categoryChartData.labels[item._index];
        vm.selectedCategory = category;
        vm.filteredTransactions = vm.allTransactions.filter(function(txn) {
          return txn.category === category;
        });
        $scope.$apply();
      }
    };
    function loadAnalytics() {
      vm.loading = true;
      TransactionFactory.getTransactions(vm.dateRange).then(function(transactions) {
        vm.allTransactions = transactions;
        var processed = AnalyticsService.processData(transactions);
        vm.categoryChartData = {
          labels: processed.categorySpending.map(function(c) { return c.category; }),
          datasets: [{
            label: 'Spending by Category',
            data: processed.categorySpending.map(function(c) { return c.totalAmount; }),
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
          }]
        };
        vm.trendChartData = {
          labels: processed.monthlyTrends.map(function(m) { return m.month + ' ' + m.year; }),
          datasets: [{
            label: 'Monthly Spend',
            data: processed.monthlyTrends.map(function(m) { return m.totalSpend; }),
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        };
        vm.loading = false;
        vm.error = null;
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
      });
    }
    loadAnalytics();
  }]);
})();