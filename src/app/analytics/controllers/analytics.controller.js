(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsService', AnalyticsController]);
  function AnalyticsController($scope, $filter, AnalyticsService) {
    var vm = this;
    vm.analytics = null;
    vm.loading = false;
    vm.error = null;
    vm.selectedPeriod = 6;
    vm.periods = [
      {label: 'Last 3 Months', value: 3},
      {label: 'Last 6 Months', value: 6},
      {label: 'Last 12 Months', value: 12}
    ];
    vm.loadAnalytics = function() {
      vm.loading = true;
      vm.error = null;
      AnalyticsService.getSpendingAnalytics(vm.selectedPeriod)
        .then(function(data) {
          vm.analytics = data;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
    };
    vm.onPeriodChange = function() {
      vm.loadAnalytics();
    };
    vm.loadAnalytics();
  }
})();