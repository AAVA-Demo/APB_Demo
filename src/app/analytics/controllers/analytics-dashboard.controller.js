(function() {
  'use strict';
  angular.module('analytics.module')
    .controller('AnalyticsDashboardController', ['AnalyticsService', 'AuthService', '$scope', function(AnalyticsService, AuthService, $scope) {
      var vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.onFilterChange = function(category) {
        vm.selectedCategory = category;
        var userId = AuthService.getUserId();
        AnalyticsService.getFilteredData(userId, category).then(function(filtered) {
          vm.filteredData = filtered;
          $scope.$apply();
        });
      };
      function loadAnalytics() {
        var userId = AuthService.getUserId();
        AnalyticsService.getSpendingAnalytics(userId).then(function(data) {
          vm.analyticsData = data;
          vm.loading = false;
          $scope.$apply();
        }).catch(function(err) {
          vm.error = 'Failed to load analytics';
          vm.loading = false;
          $scope.$apply();
        });
      }
      loadAnalytics();
    }]);
})();