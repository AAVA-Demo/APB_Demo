(function() {
  'use strict';
  angular.module('creditCardApp').controller('SpendingAnalyticsController', ['$scope', 'AnalyticsService', 'AuthService', function($scope, AnalyticsService, AuthService) {
    var vm = this;
    vm.spendingData = null;
    vm.loading = true;
    vm.error = null;
    vm.userId = AuthService.getCurrentUserId();
    vm.dateRange = { start: '2024-01-01', end: '2024-12-31' };
    function loadSpendingData() {
      vm.loading = true;
      AnalyticsService.getSpendingData(vm.userId, vm.dateRange).then(function(data) {
        vm.spendingData = data;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load spending analytics';
        vm.loading = false;
      });
    }
    loadSpendingData();
  }]);
})();