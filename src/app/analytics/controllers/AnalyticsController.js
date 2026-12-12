(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', '$q', 'AnalyticsService', 'TransactionDataService', 'CategorizationService', function($scope, $q, AnalyticsService, TransactionDataService, CategorizationService) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.categoryData = [];
      vm.monthlyData = [];
      vm.transactions = [];
      vm.categoryChartData = null;
      vm.monthlyChartData = null;
      vm.selectedCategory = null;
      vm.init = function() {
        const endDate = new Date().toISOString().split('T')[0];
        const startDate = new Date();
        startDate.setMonth(startDate.getMonth() - 12);
        const startDateStr = startDate.toISOString().split('T')[0];
        TransactionDataService.getTransactions(startDateStr, endDate)
          .then(function(transactions) {
            vm.transactions = CategorizationService.categorizeTransactions(transactions);
            vm.categoryData = AnalyticsService.aggregateByCategory(vm.transactions);
            vm.monthlyData = AnalyticsService.aggregateByMonth(vm.transactions);
            vm.prepareCategoryChart();
            vm.prepareMonthlyChart();
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
            console.error('Analytics error:', error);
          });
      };
      vm.prepareCategoryChart = function() {
        vm.categoryChartData = {
          labels: vm.categoryData.map(function(c) { return c.category; }),
          datasets: [{
            label: 'Spending by Category',
            data: vm.categoryData.map(function(c) { return c.totalAmount; }),
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
          }]
        };
      };
      vm.prepareMonthlyChart = function() {
        vm.monthlyChartData = {
          labels: vm.monthlyData.map(function(m) { return m.month; }),
          datasets: [{
            label: 'Monthly Spending Trend',
            data: vm.monthlyData.map(function(m) { return m.totalSpend; }),
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        };
      };
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
        const filtered = vm.transactions.filter(function(txn) {
          return txn.category === category;
        });
        console.log('Filtered transactions for', category, ':', filtered);
      };
      vm.init();
    }]);
})();