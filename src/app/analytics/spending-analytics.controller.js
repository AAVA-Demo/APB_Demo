(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('SpendingAnalyticsController', SpendingAnalyticsController);
  SpendingAnalyticsController.$inject = ['$scope', 'TransactionDataFactory', 'AggregationService'];
  function SpendingAnalyticsController($scope, TransactionDataFactory, AggregationService) {
    var vm = this;
    vm.categoryData = [];
    vm.loading = true;
    vm.error = null;
    activate();
    function activate() {
      loadAnalytics();
    }
    function loadAnalytics() {
      vm.loading = true;
      vm.error = null;
      var dateRange = {
        from: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString(),
        to: new Date().toISOString()
      };
      TransactionDataFactory.getTransactions(dateRange)
        .then(function(transactions) {
          vm.categoryData = AggregationService.aggregateByCategory(transactions);
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load spending analytics. Please try again.';
          vm.loading = false;
        });
    }
  }
})();