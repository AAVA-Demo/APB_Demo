(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.analyticsData = {};
      vm.init = function() {
        AnalyticsService.getSpendingAnalytics().then(function(data) {
          vm.analyticsData = data;
          $scope.analyticsData = data;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
      };
      vm.refresh = function() {
        vm.loading = true;
        vm.error = null;
        AnalyticsService.getSpendingAnalytics(true).then(function(data) {
          vm.analyticsData = data;
          $scope.analyticsData = data;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to refresh analytics.';
          vm.loading = false;
        });
      };
      vm.init();
    }]);
})();