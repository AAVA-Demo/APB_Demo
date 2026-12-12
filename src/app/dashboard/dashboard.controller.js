angular.module('creditCardApp').controller('DashboardController', ['KPIService', '$scope', '$interval', function(KPIService, $scope, $interval) {
  var vm = this;
  vm.kpis = null;
  vm.loading = true;
  vm.error = null;

  function loadKPIs() {
    vm.loading = true;
    KPIService.getKPIs().then(function(data) {
      vm.kpis = data;
      vm.loading = false;
      vm.error = null;
    }).catch(function(err) {
      vm.error = 'Failed to load dashboard data. Please try again.';
      vm.loading = false;
    });
  }

  loadKPIs();
  var refreshInterval = $interval(loadKPIs, 60000);

  $scope.$on('$destroy', function() {
    if (refreshInterval) {
      $interval.cancel(refreshInterval);
    }
  });
}]);