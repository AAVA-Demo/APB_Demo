(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('TrendAnalysisController', ['TransactionDataFactory', 'CategoryService', '$filter', '$scope', function(TransactionDataFactory, CategoryService, $filter, $scope) {
      var vm = this;
      vm.trendData = null;
      vm.loading = true;
      vm.error = null;
      vm.loadTrends = function() {
        vm.loading = true;
        TransactionDataFactory.fetchTransactions()
          .then(function(transactions) {
            vm.trendData = CategoryService.calculateMonthlyTrends(transactions);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load trend data';
            vm.loading = false;
          });
      };
      vm.loadTrends();
    }]);
})();