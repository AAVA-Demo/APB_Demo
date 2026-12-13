(function() {
  'use strict';
  angular.module('analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'TransactionDataFactory', function($scope, AnalyticsService, TransactionDataFactory) {
      const vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      const userId = 'user123';
      const endDate = new Date();
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 12);
      vm.dateRange = {
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0]
      };
      vm.categories = [
        'Food & Dining',
        'Fuel',
        'Shopping',
        'Travel',
        'Entertainment',
        'Utilities',
        'Healthcare',
        'Education',
        'Miscellaneous'
      ];
      function loadAnalytics() {
        vm.loading = true;
        AnalyticsService.getSpendingAnalytics(userId, vm.dateRange)
          .then(function(data) {
            vm.analyticsData = data;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
            $scope.$apply();
          });
      }
      vm.updateDateRange = function() {
        loadAnalytics();
      };
      loadAnalytics();
    }]);
  AnalyticsController.$inject = ['$scope', 'AnalyticsService', 'TransactionDataFactory'];
})();