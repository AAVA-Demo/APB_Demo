(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', DashboardController);
  DashboardController.$inject = ['$scope', '$rootScope', 'DashboardService', 'PollingService'];
  function DashboardController($scope, $rootScope, DashboardService, PollingService) {
    var vm = this;
    vm.kpiData = null;
    vm.loading = true;
    vm.error = null;
    vm.lastUpdated = null;
    vm.init = function() {
      vm.loadKPIs();
      PollingService.startPolling(function() {
        vm.loadKPIs();
      }, 60000);
    };
    vm.loadKPIs = function() {
      var userId = $rootScope.currentUser.userId;
      DashboardService.getMockKPIs(userId)
        .then(function(data) {
          vm.kpiData = data;
          vm.lastUpdated = new Date();
          vm.loading = false;
          vm.error = null;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
    };
    $scope.$on('$destroy', function() {
      PollingService.stopPolling();
    });
    vm.init();
  }
})();