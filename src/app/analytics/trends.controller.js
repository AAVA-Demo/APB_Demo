(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('TrendsController', TrendsController);
  TrendsController.$inject = ['$scope', 'TransactionDataFactory', 'AggregationService'];
  function TrendsController($scope, TransactionDataFactory, AggregationService) {
    var vm = this;
    vm.trendData = [];
    vm.loading = true;
    vm.error = null;
    activate();
    function activate() {
      loadTrends();
    }
    function loadTrends() {
      vm.loading = true;
      vm.error = null;
      var dateRange = {
        from: new Date(new Date().getFullYear() - 1, new Date().getMonth(), 1).toISOString(),
        to: new Date().toISOString()
      };
      TransactionDataFactory.getTransactions(dateRange)
        .then(function(transactions) {
          vm.trendData = AggregationService.aggregateByMonth(transactions);
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load spending trends. Please try again.';
          vm.loading = false;
        });
    }
  }
})();