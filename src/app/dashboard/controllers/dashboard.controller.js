(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['$scope', 'KPIService', 'DataSyncFactory', function($scope, KPIService, DataSyncFactory) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.kpiCards = [];
    function loadKPIs() {
      KPIService.getAggregatedKPIs().then(function(data) {
        vm.kpis = data;
        vm.kpiCards = [
          { title: 'Monthly Spend', value: data.monthlySpend, icon: 'fa-credit-card', colorClass: 'text-info' },
          { title: 'Total Credit Limit', value: data.totalCreditLimit, icon: 'fa-bank', colorClass: 'text-success' },
          { title: 'Available Credit', value: data.availableCredit, icon: 'fa-money', colorClass: 'text-warning' },
          { title: 'Outstanding Amount', value: data.outstandingAmount, icon: 'fa-exclamation-circle', colorClass: 'text-danger' }
        ];
        vm.loading = false;
      });
    }
    loadKPIs();
    DataSyncFactory.startSync(function(data) {
      vm.kpis = data;
      vm.kpiCards[0].value = data.monthlySpend;
      vm.kpiCards[1].value = data.totalCreditLimit;
      vm.kpiCards[2].value = data.availableCredit;
      vm.kpiCards[3].value = data.outstandingAmount;
      $scope.$apply();
    });
    $scope.$on('$destroy', function() {
      DataSyncFactory.stopSync();
    });
  }]);
})();