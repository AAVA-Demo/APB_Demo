angular.module('dashboard')
  .controller('DashboardController', ['$scope', '$interval', 'KPIService', 'AuthService', function($scope, $interval, KPIService, AuthService) {
    var vm = this;
    vm.kpiSummary = null;
    vm.loading = false;
    vm.error = null;
    var refreshInterval;
    vm.init = function() {
      vm.loadKPIs();
      refreshInterval = $interval(function() {
        vm.refreshKPIs();
      }, 60000);
    };
    vm.loadKPIs = function() {
      vm.loading = true;
      var userId = AuthService.getUserId();
      KPIService.getKPISummary(userId).then(function(summary) {
        vm.kpiSummary = summary;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
      });
    };
    vm.refreshKPIs = function() {
      var userId = AuthService.getUserId();
      KPIService.refreshKPIs(userId).then(function(summary) {
        vm.kpiSummary = summary;
      }).catch(function(error) {
        console.error('Failed to refresh KPIs:', error);
      });
    };
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
    vm.init();
  }]);