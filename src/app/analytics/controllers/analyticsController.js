(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('analyticsController', ['$scope', 'transactionCategorizationService', 'spendingInsightsFactory', function($scope, transactionCategorizationService, spendingInsightsFactory) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.spendingData = null;
      vm.insights = null;
      
      function init() {
        vm.loading = true;
        transactionCategorizationService.getCategorizedSpending()
          .then(function(categorizedData) {
            vm.insights = spendingInsightsFactory.aggregateByCategory(categorizedData);
            vm.spendingData = vm.insights.categories;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
            $scope.$apply();
          });
      }
      
      init();
    }]);
})();