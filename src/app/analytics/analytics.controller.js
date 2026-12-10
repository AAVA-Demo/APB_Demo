(function() {
  'use strict';
  angular.module('analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
      const vm = this;
      vm.analyticsData = {};
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        AnalyticsService.getSpendingInsights().then(function(data) {
          vm.analyticsData = data;
          $scope.categorySpending = data.categorySpending;
          $scope.monthlyTrends = data.monthlyTrends;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
      };
      vm.formatCurrency = function(amount) {
        return '₹' + (amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      };
      vm.init();
    }]);
})();