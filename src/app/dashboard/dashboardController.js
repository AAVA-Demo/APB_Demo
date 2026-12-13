(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['$scope', 'KPIService', 'AuthService', 'CreditCardDataFactory', function($scope, KPIService, AuthService, CreditCardDataFactory) {
      var vm = this;
      vm.kpis = {};
      vm.isLoading = true;
      function loadKPIs() {
        var userId = AuthService.getUserId();
        KPIService.getKPIs(userId).then(function(data) {
          vm.kpis = data;
          CreditCardDataFactory.cacheKPIs(data);
          vm.isLoading = false;
        }, function(error) {
          vm.isLoading = false;
          vm.error = 'Failed to load KPI data';
        });
      }
      loadKPIs();
      vm.refresh = function() {
        vm.isLoading = true;
        loadKPIs();
      };
    }]);
})();