(function() {
  'use strict';
  angular.module('app.analytics').controller('SpendingAnalyticsController', ['$scope', '$filter', 'AnalyticsEngineService', function($scope, $filter, AnalyticsEngineService) {
    var vm = this;
    vm.loading = true;
    vm.analytics = null;
    vm.error = null;
    vm.dateRange = {
      from: new Date(new Date().setMonth(new Date().getMonth() - 12)),
      to: new Date()
    };
    vm.selectedCategory = null;
    vm.filterByCategory = function(category) {
      vm.selectedCategory = category;
    };
    function loadAnalytics() {
      vm.loading = true;
      AnalyticsEngineService.getSpendingAnalytics(vm.dateRange).then(function(data) {
        vm.analytics = data;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(err) {
        vm.error = 'Failed to load spending analytics';
        vm.loading = false;
        $scope.$apply();
      });
    }
    loadAnalytics();
  }]);
})();