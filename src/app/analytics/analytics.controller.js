(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['DataAnalyticsService', '$scope', function(DataAnalyticsService, $scope) {
      var vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.loadAnalytics = function() {
        vm.loading = true;
        DataAnalyticsService.getSpendingAnalytics().then(function(data) {
          vm.analyticsData = data;
          vm.loading = false;
        }).catch(function(error) {
          vm.loading = false;
          console.error('Failed to load analytics', error);
        });
      };
      vm.loadAnalytics();
    }]);
})();