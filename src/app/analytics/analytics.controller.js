(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsService', function($scope, $filter, AnalyticsService) {
      var vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      vm.filters = {
        period: '12months',
        startDate: null,
        endDate: null,
        cardId: null
      };
      vm.loadAnalytics = function() {
        vm.loading = true;
        vm.error = null;
        AnalyticsService.getSpendingAnalytics(vm.filters)
          .then(function(data) {
            vm.analyticsData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      };
      vm.updateFilters = function(newFilters) {
        angular.extend(vm.filters, newFilters);
        vm.loadAnalytics();
      };
      vm.loadAnalytics();
    }]);
})();