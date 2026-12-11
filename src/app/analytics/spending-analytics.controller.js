(function() {
  'use strict';
  angular.module('creditCardApp').controller('SpendingAnalyticsController', ['AnalyticsService', 'AuthService', '$scope', '$filter', function(AnalyticsService, AuthService, $scope, $filter) {
    var vm = this;
    vm.spendingData = null;
    vm.loading = true;
    vm.error = null;
    vm.dateRange = {
      from: '2024-01-01',
      to: '2024-12-31'
    };
    var userId = AuthService.getUserId();
    function loadAnalytics() {
      vm.loading = true;
      AnalyticsService.getSpendingSummary(userId, vm.dateRange).then(function(summary) {
        vm.spendingData = summary;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load spending analytics. Please try again.';
        vm.loading = false;
      });
    }
    vm.refreshAnalytics = function() {
      loadAnalytics();
    };
    loadAnalytics();
  }]);
})();