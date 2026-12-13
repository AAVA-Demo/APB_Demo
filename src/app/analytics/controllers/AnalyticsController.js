(function() {
  'use strict';
  angular.module('spendingAnalytics').controller('AnalyticsController', ['SpendingAggregationService', '$scope', '$filter', function(SpendingAggregationService, $scope, $filter) {
    var vm = this;
    vm.spendingData = null;
    vm.selectedMonth = '2024-12';
    vm.loading = true;
    function loadAnalytics() {
      SpendingAggregationService.getCategoryWiseSpending(vm.selectedMonth).then(function(data) {
        vm.spendingData = data;
        vm.loading = false;
      }).catch(function(err) {
        vm.loading = false;
        console.error('Error loading analytics:', err);
      });
    }
    vm.changeMonth = function(month) {
      vm.selectedMonth = month;
      vm.loading = true;
      loadAnalytics();
    };
    loadAnalytics();
  }]);
})();