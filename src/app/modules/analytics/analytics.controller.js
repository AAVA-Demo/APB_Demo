(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', 'TransactionDataService', 'AnalyticsEngineService', AnalyticsController]);
  function AnalyticsController($scope, TransactionDataService, AnalyticsEngineService) {
    var vm = this;
    vm.loading = true;
    vm.error = null;
    vm.analyticsSummary = null;
    vm.dateRange = {
      start: new Date(new Date().setMonth(new Date().getMonth() - 12)),
      end: new Date()
    };
    vm.refreshAnalytics = refreshAnalytics;
    vm.$onInit = function() {
      loadAnalytics();
    };
    function loadAnalytics() {
      vm.loading = true;
      vm.error = null;
      TransactionDataService.getTransactions(vm.dateRange)
        .then(function(transactions) {
          vm.analyticsSummary = AnalyticsEngineService.aggregateData(transactions);
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
    }
    function refreshAnalytics() {
      loadAnalytics();
    }
  }
})();