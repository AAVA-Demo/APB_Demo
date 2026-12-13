(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
      const vm = this;
      vm.monthlyTrends = [];
      vm.categoryBreakdown = [];
      vm.loading = true;
      vm.error = null;
      AnalyticsService.loadSpendingData()
        .then(function(data) {
          vm.monthlyTrends = data.monthlyTrends;
          vm.categoryBreakdown = data.categoryBreakdown;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
    }]);
})();