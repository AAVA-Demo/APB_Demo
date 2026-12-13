(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', '$q', 'AnalyticsService', function($scope, $q, AnalyticsService) {
      var vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        vm.loading = true;
        vm.error = null;
        $q.all([
          AnalyticsService.getCategorySpending(),
          AnalyticsService.getMonthlyTrends()
        ])
        .then(function(results) {
          vm.categoryData = results[0];
          vm.trendData = results[1];
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
      };
      vm.init();
    }]);
})();