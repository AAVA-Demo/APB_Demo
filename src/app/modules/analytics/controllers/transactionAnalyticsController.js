(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('transactionAnalyticsController', ['$scope', '$filter', 'analyticsService', function($scope, $filter, analyticsService) {
      const vm = this;
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.categoryData = [];
      vm.loading = true;
      vm.error = null;
      vm.searchText = '';
      vm.selectedCategory = '';
      vm.dateFrom = null;
      vm.dateTo = null;
      vm.chartLabels = [];
      vm.chartData = [];
      vm.chartOptions = {
        responsive: true,
        maintainAspectRatio: false
      };
      function loadTransactions() {
        vm.loading = true;
        analyticsService.loadTransactions()
          .then(function(result) {
            vm.transactions = result.transactions;
            vm.filteredTransactions = result.transactions;
            vm.categoryData = result.categoryData;
            updateChartData();
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(err) {
            vm.error = 'Failed to load transaction data. Please try again.';
            vm.loading = false;
          });
      }
      loadTransactions();
      function updateChartData() {
        vm.chartLabels = vm.categoryData.map(function(cat) { return cat.category; });
        vm.chartData = [vm.categoryData.map(function(cat) { return cat.totalSpend; })];
      }
      vm.filterTransactions = function() {
        let filtered = vm.transactions;
        if (vm.searchText) {
          filtered = $filter('filter')(filtered, vm.searchText);
        }
        if (vm.selectedCategory) {
          filtered = $filter('filter')(filtered, {category: vm.selectedCategory});
        }
        if (vm.dateFrom) {
          filtered = filtered.filter(function(t) {
            return new Date(t.transactionDate) >= new Date(vm.dateFrom);
          });
        }
        if (vm.dateTo) {
          filtered = filtered.filter(function(t) {
            return new Date(t.transactionDate) <= new Date(vm.dateTo);
          });
        }
        vm.filteredTransactions = filtered;
      };
      vm.refresh = loadTransactions;
    }]);
})();