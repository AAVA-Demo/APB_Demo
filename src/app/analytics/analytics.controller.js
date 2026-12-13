(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', ['AnalyticsService', '$scope', '$filter', function(AnalyticsService, $scope, $filter) {
    var vm = this;
    vm.analytics = {};
    vm.loading = true;
    vm.init = function() {
      var dateRange = { from: '2023-01-01', to: '2024-12-31' };
      vm.loadAnalytics('user123', dateRange);
    };
    vm.loadAnalytics = function(userId, dateRange) {
      vm.loading = true;
      AnalyticsService.getSpendingAnalytics(userId, dateRange).then(function(data) {
        vm.analytics = data;
        vm.loading = false;
      }, function(error) {
        vm.loading = false;
      });
    };
    vm.filterByCategory = function(category) {
      console.log('Filtering by category:', category);
    };
    vm.init();
  }]);
})();