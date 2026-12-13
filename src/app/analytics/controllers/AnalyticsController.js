(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', 'TransactionService', 'AnalyticsDataService', AnalyticsController]);
  function AnalyticsController($scope, TransactionService, AnalyticsDataService) {
    var vm = this;
    vm.transactions = [];
    vm.categorySpending = [];
    vm.monthlyTrends = [];
    vm.selectedPeriod = '12M';
    vm.isLoading = false;
    vm.errorMessage = '';
    vm.changePeriod = function(period) {
      vm.selectedPeriod = period;
      loadAnalytics();
    };
    function loadAnalytics() {
      vm.isLoading = true;
      vm.errorMessage = '';
      TransactionService.getTransactions(vm.selectedPeriod)
        .then(function(transactions) {
          vm.transactions = transactions;
          return AnalyticsDataService.processTransactions(transactions);
        })
        .then(function(processedData) {
          vm.categorySpending = processedData.categorySpending;
          vm.monthlyTrends = processedData.monthlyTrends;
          vm.isLoading = false;
        })
        .catch(function(error) {
          vm.errorMessage = 'Failed to load analytics data. Please try again.';
          vm.isLoading = false;
        });
    }
    function init() {
      loadAnalytics();
    }
    init();
  }
})();