(function() {
  'use strict';
  angular.module('creditCardApp').controller('spendingAnalyticsController', ['$scope', 'transactionDataService', 'analyticsService', function($scope, transactionDataService, analyticsService) {
    var vm = this;
    vm.analytics = null;
    vm.loading = true;
    vm.error = null;
    function init() {
      transactionDataService.fetchTransactions('user123', 12).then(function(transactions) {
        return analyticsService.analyzeSpending(transactions);
      }).then(function(analytics) {
        vm.analytics = analytics;
        vm.loading = false;
        $scope.$broadcast('analyticsLoaded', analytics);
      }).catch(function(error) {
        vm.error = 'Failed to load analytics';
        vm.loading = false;
      });
    }
    init();
  }]);
})();