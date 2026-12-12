(function() {
  'use strict';
  angular.module('creditCardDashboard').controller('DashboardController', ['$scope', 'KPIService', function($scope, KPIService) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    KPIService.getKPIs().then(function(data) {
      vm.kpis = data;
      vm.loading = false;
    }).catch(function() {
      vm.loading = false;
    });
  }]);
})();