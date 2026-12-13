(function() {
  'use strict';
  angular.module('dashboard.module')
    .controller('DashboardController', DashboardController);
  DashboardController.$inject = ['$scope', '$interval', 'DashboardService'];
  function DashboardController($scope, $interval, DashboardService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    vm.lastUpdated = null;
    vm.refreshKPIs = refreshKPIs;
    activate();
    function activate() {
      loadKPIs();
      $interval(loadKPIs, 300000);
    }
    function loadKPIs() {
      vm.loading = true;
      vm.error = null;
      DashboardService.getKPIs()
        .then(function(response) {
          vm.kpis = response.kpis;
          vm.lastUpdated = response.lastUpdated;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
          console.error('Dashboard error:', error);
        });
    }
    function refreshKPIs() {
      loadKPIs();
    }
  }
})();