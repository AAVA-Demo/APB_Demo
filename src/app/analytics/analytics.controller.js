(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['AnalyticsService', '$scope', '$filter', function(AnalyticsService, $scope, $filter) {
      var vm = this;
      vm.monthlyTrends = [];
      vm.categorySpending = [];
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.loading = true;
      vm.error = null;
      vm.filters = {
        category: '',
        dateFrom: null,
        dateTo: null
      };
      function loadAnalytics() {
        vm.loading = true;
        var dateRange = {
          from: new Date(new Date().setMonth(new Date().getMonth() - 6)),
          to: new Date()
        };
        AnalyticsService.getSpendingData(dateRange)
          .then(function(data) {
            vm.monthlyTrends = data.monthlyTrends;
            vm.categorySpending = data.categorySpending;
            vm.transactions = data.transactions;
            vm.filteredTransactions = vm.transactions;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      }
      vm.applyFilter = function() {
        vm.filteredTransactions = $filter('transactionFilter')(vm.transactions, vm.filters);
      };
      vm.clearFilter = function() {
        vm.filters = {category: '', dateFrom: null, dateTo: null};
        vm.filteredTransactions = vm.transactions;
      };
      loadAnalytics();
    }]);
})();