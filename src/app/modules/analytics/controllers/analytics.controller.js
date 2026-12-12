(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['AnalyticsService', '$scope', '$filter', function(AnalyticsService, $scope, $filter) {
      var vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedPeriod = 12;
      vm.loadAnalytics = function() {
        vm.loading = true;
        AnalyticsService.getSpendingAnalytics(vm.selectedPeriod).then(
          function(data) {
            vm.analyticsData = data;
            vm.loading = false;
          },
          function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          }
        );
      };
      vm.loadAnalytics();
    }]);
  angular.module('creditCard.analytics').controller('AnalyticsController').$inject = ['AnalyticsService', '$scope', '$filter'];
})();