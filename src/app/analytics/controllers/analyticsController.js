(function() {
  'use strict';
  angular.module('creditCardApp').controller('analyticsController', ['$scope', 'transactionService', 'analyticsFactory', function($scope, transactionService, analyticsFactory) {
    const vm = this;
    vm.categoryData = null;
    vm.trendData = null;
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      transactionService.getTransactions().then(transactions => {
        return analyticsFactory.processTransactions(transactions);
      }).then(processedData => {
        vm.categoryData = processedData.categoryData;
        vm.trendData = processedData.trendData;
        vm.loading = false;
        $scope.$apply();
      }).catch(err => {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.init();
  }]);
})();