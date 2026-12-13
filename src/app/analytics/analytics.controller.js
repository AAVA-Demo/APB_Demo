(function() {
  'use strict';
  angular.module('analytics.module').controller('AnalyticsController', ['AnalyticsService', '$scope', function(AnalyticsService, $scope) {
    var vm = this;
    vm.analyticsData = {};
    vm.loading = true;
    vm.dateRange = '2023-01';
    vm.filters = {};
    function loadAnalytics() {
      AnalyticsService.getSpendingAnalytics('user123', vm.dateRange, vm.filters).then(function(data) {
        vm.analyticsData = data;
        vm.loading = false;
      }).catch(function() {
        vm.loading = false;
      });
    }
    vm.applyFilters = function() {
      loadAnalytics();
    };
    loadAnalytics();
  }]);
})();