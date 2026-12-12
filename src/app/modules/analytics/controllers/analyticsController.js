(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('analyticsController', ['$scope', 'analyticsService', function($scope, analyticsService) {
      const vm = this;
      vm.analytics = null;
      vm.loading = true;
      vm.error = null;
      vm.dateRange = null;
      function loadAnalytics() {
        analyticsService.getSpendingAnalytics(vm.dateRange)
          .then(function(data) {
            vm.analytics = data;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      }
      vm.applyFilter = function() {
        vm.loading = true;
        loadAnalytics();
      };
      loadAnalytics();
    }]);
})();