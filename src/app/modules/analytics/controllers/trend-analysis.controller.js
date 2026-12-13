(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('TrendAnalysisController', ['$scope', 'AnalyticsService', 'TransactionService', function($scope, AnalyticsService, TransactionService) {
      const vm = this;
      vm.trendData = [];
      vm.selectedPeriod = 12;
      vm.loading = true;
      vm.error = null;
      function loadTrends() {
        vm.loading = true;
        AnalyticsService.getMonthlyTrends(vm.selectedPeriod)
          .then(function(data) {
            vm.trendData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load trend data';
            vm.loading = false;
          });
      }
      vm.changePeriod = function(months) {
        vm.selectedPeriod = months;
        loadTrends();
      };
      loadTrends();
    }]);
})();