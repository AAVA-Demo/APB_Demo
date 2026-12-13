(function() {
  'use strict';
  angular.module('analytics')
    .controller('AnalyticsController', ['analyticsService', '$scope', '$filter', function(analyticsService, $scope, $filter) {
      var vm = this;
      vm.analytics = {};
      vm.loading = true;

      activate();

      function activate() {
        analyticsService.getSpendingAnalytics()
          .then(function(data) {
            vm.analytics = data;
            $scope.analytics = data;
            vm.loading = false;
          })
          .catch(function(error) {
            console.error('Error loading analytics:', error);
            vm.loading = false;
          });
      }
    }]);
})();