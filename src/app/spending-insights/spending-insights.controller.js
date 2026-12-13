(function() {
  'use strict';
  angular.module('spendingInsights.module').controller('SpendingInsightsController', ['SpendingInsightsService', '$scope', '$filter', function(SpendingInsightsService, $scope, $filter) {
    var vm = this;
    vm.insights = {};
    vm.loading = true;
    vm.dateRange = '2023-01';
    vm.filters = {};
    function loadInsights() {
      SpendingInsightsService.getSpendingInsights('user123', vm.dateRange, vm.filters).then(function(data) {
        vm.insights = data;
        vm.loading = false;
      }).catch(function() {
        vm.loading = false;
      });
    }
    vm.applyFilter = function(category) {
      vm.filters.category = category;
      loadInsights();
    };
    loadInsights();
  }]);
})();