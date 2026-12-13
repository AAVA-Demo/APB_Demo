angular.module('creditCardApp.dashboard')
  .controller('DashboardController', ['$scope', '$interval', 'DashboardService', 'AuthService', function($scope, $interval, DashboardService, AuthService) {
    var vm = this;
    vm.kpiData = {};
    vm.loading = true;
    vm.error = null;
    function loadKPIs() {
      vm.loading = true;
      DashboardService.getKPIs()
        .then(function(data) {
          vm.kpiData = data;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
    }
    AuthService.validateSession()
      .then(function() {
        loadKPIs();
        var refreshInterval = $interval(loadKPIs, 60000);
        $scope.$on('$destroy', function() {
          $interval.cancel(refreshInterval);
        });
      })
      .catch(function() {
        vm.error = 'Session expired. Please login again.';
      });
  }]);