(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['AnalyticsEngineService', '$scope', '$filter', function(AnalyticsEngineService, $scope, $filter) {
      var vm = this;
      vm.analyticsData = null;
      vm.isLoading = true;
      vm.error = null;
      function loadAnalytics() {
        vm.isLoading = true;
        var dateRange = {
          startDate: new Date(Date.now() - 365*24*60*60*1000),
          endDate: new Date()
        };
        AnalyticsEngineService.getAnalyticsData(dateRange).then(function(data) {
          vm.analyticsData = data;
          vm.isLoading = false;
          $scope.$apply();
        }).catch(function(err) {
          vm.error = 'Failed to load analytics data';
          vm.isLoading = false;
          $scope.$apply();
        });
      }
      loadAnalytics();
    }]);
})();