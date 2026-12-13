(function() {
  'use strict';
  angular.module('analytics.module')
    .controller('AnalyticsController', ['analyticsService', '$scope', function(analyticsService, $scope) {
      const vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      vm.dateRange = {
        startDate: new Date(new Date().setMonth(new Date().getMonth() - 12)).toISOString().slice(0, 10),
        endDate: new Date().toISOString().slice(0, 10)
      };
      vm.selectedCategory = null;
      const userId = 'user123';
      function loadAnalytics() {
        vm.loading = true;
        const dateRange = {
          startDate: vm.dateRange.startDate,
          endDate: vm.dateRange.endDate
        };
        analyticsService.getSpendingAnalytics(userId, dateRange, vm.selectedCategory)
          .then(data => {
            vm.analyticsData = data;
            vm.loading = false;
          })
          .catch(error => {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      }
      vm.applyDateFilter = function() {
        loadAnalytics();
      };
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
        loadAnalytics();
      };
      vm.clearCategoryFilter = function() {
        vm.selectedCategory = null;
        loadAnalytics();
      };
      loadAnalytics();
    }]);
})();