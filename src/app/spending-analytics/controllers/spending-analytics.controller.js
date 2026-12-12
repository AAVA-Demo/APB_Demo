(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .controller('SpendingAnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
      var vm = this;
      vm.analyticsSummary = null;
      vm.loading = true;
      vm.error = null;
      function init() {
        AnalyticsService.getSpendingAnalytics(null).then(function(summary) {
          vm.analyticsSummary = summary;
          $scope.monthlyTrends = summary.monthlyTrends;
          $scope.categoryBreakdown = summary.categoryBreakdown;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
      }
      init();
    }]);
})();