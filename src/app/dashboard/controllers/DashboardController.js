(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['$scope', '$interval', 'cardDataService', 'aggregationService', function($scope, $interval, cardDataService, aggregationService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    function loadKPIs() {
      vm.loading = true;
      cardDataService.getAllCards('U001').then(function(cards) {
        vm.kpis = aggregationService.calculateKPIs(cards);
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    loadKPIs();
    var refreshInterval = $interval(function() {
      loadKPIs();
    }, 60000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();