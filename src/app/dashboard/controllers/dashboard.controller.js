(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'CreditCardDataService', 'AuthService', function($scope, $interval, CreditCardDataService, AuthService) {
      var vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      vm.refreshInterval = null;
      vm.init = init;
      vm.loadKPIs = loadKPIs;
      vm.init();
      function init() {
        AuthService.validateSession()
          .then(function(session) {
            vm.userId = session.userId || 'user-123';
            vm.loadKPIs();
            vm.refreshInterval = $interval(vm.loadKPIs, 60000);
          })
          .catch(function(error) {
            vm.error = 'Authentication failed';
            vm.loading = false;
          });
      }
      function loadKPIs() {
        CreditCardDataService.getConsolidatedKPIs(vm.userId)
          .then(function(data) {
            vm.kpis = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      }
      $scope.$on('$destroy', function() {
        if (vm.refreshInterval) {
          $interval.cancel(vm.refreshInterval);
        }
      });
    }]);
})();