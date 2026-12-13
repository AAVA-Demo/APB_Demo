(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['AnalyticsEngineService', '$scope', function(AnalyticsEngineService, $scope) {
      const vm = this;
      vm.spendingData = {};
      vm.loading = true;
      vm.error = null;
      vm.dateRange = {
        startDate: new Date(new Date().getFullYear(), 0, 1),
        endDate: new Date()
      };
      vm.init = function() {
        vm.loadAnalytics();
      };
      vm.loadAnalytics = function() {
        vm.loading = true;
        AnalyticsEngineService.getSpendingAnalytics(vm.dateRange)
          .then(function(data) {
            vm.spendingData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      };
      vm.formatCurrency = function(amount) {
        return '₹' + (amount || 0).toLocaleString('en-IN');
      };
      vm.init();
    }]);
})();