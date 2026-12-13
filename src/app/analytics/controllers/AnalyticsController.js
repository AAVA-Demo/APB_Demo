(function() {
  'use strict';
  angular.module('analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
      var vm = this;
      vm.analyticsSummary = {};
      vm.loading = true;
      vm.error = null;
      AnalyticsService.getAnalyticsSummary().then(function(data) {
        vm.analyticsSummary = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }]);
})();