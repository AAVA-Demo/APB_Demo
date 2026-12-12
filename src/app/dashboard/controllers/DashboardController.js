(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', DashboardController);
  DashboardController.$inject = ['$scope', 'CreditCardService', 'DataRefreshFactory'];
  function DashboardController($scope, CreditCardService, DataRefreshFactory) {
    var vm = this;
    vm.kpiData = null;
    vm.loading = true;
    vm.error = null;
    activate();
    function activate() {
      loadKPIData();
      DataRefreshFactory.startAutoRefresh(loadKPIData, 30000);
      $scope.$on('$destroy', function() {
        DataRefreshFactory.stopAutoRefresh();
      });
    }
    function loadKPIData() {
      vm.loading = true;
      vm.error = null;
      CreditCardService.getKPIData()
        .then(function(data) {
          vm.kpiData = data;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
    }
  }
})();