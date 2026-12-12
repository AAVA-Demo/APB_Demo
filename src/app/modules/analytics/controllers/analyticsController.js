(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', 'transactionAnalyticsService', function($scope, transactionAnalyticsService) {
      var vm = this;
      vm.analytics = {};
      vm.loading = true;
      vm.error = null;
      vm.dateRange = {
        startDate: getDefaultStartDate(),
        endDate: getDefaultEndDate()
      };
      function getDefaultStartDate() {
        var date = new Date();
        date.setMonth(date.getMonth() - 6);
        return date.toISOString().split('T')[0];
      }
      function getDefaultEndDate() {
        return new Date().toISOString().split('T')[0];
      }
      function loadAnalytics() {
        vm.loading = true;
        transactionAnalyticsService.getSpendingAnalytics(vm.dateRange)
          .then(function(analytics) {
            vm.analytics = analytics;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics';
            vm.loading = false;
          });
      }
      vm.refreshAnalytics = function() {
        loadAnalytics();
      };
      loadAnalytics();
    }]);
})();