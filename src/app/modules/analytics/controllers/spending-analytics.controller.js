(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('SpendingAnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
      const vm = this;
      vm.analyticsData = null;
      vm.isLoading = true;
      vm.error = null;
      vm.dateRange = {
        startDate: new Date(new Date().setMonth(new Date().getMonth() - 12)),
        endDate: new Date()
      };
      vm.categories = AnalyticsService.getCategories();
      
      vm.init = function() {
        vm.loadAnalytics();
      };
      
      vm.loadAnalytics = function() {
        vm.isLoading = true;
        vm.error = null;
        AnalyticsService.getSpendingAnalytics(vm.dateRange)
          .then(function(data) {
            vm.analyticsData = data;
            vm.isLoading = false;
            $scope.$broadcast('analyticsDataUpdated', data);
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.isLoading = false;
          });
      };
      
      vm.onDateRangeChange = function() {
        vm.loadAnalytics();
      };
      
      vm.getTotalSpending = function() {
        return vm.analyticsData ? vm.analyticsData.totalSpending : 0;
      };
      
      vm.init();
    }]);
})();