(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
      const vm = this;
      vm.analytics = null;
      vm.loading = true;
      vm.error = null;
      vm.dateRange = {
        start: new Date(new Date().setMonth(new Date().getMonth() - 3)),
        end: new Date()
      };
      vm.loadAnalytics = function() {
        vm.loading = true;
        AnalyticsService.getSpendingAnalytics(vm.dateRange).then(data => {
          vm.analytics = data;
          vm.loading = false;
        }).catch(err => {
          vm.error = 'Failed to load analytics';
          vm.loading = false;
        });
      };
      vm.loadAnalytics();
      vm.applyFilter = function(newDateRange) {
        vm.dateRange = newDateRange;
        vm.loadAnalytics();
      };
    }]);
})();