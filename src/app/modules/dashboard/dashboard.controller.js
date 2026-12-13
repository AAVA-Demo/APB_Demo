(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', 'KPIService', function($scope, KPIService) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.kpiData = null;
      vm.init = function() {
        KPIService.getKPIs()
          .then(function(data) {
            vm.kpiData = data;
            $scope.kpiData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      };
      vm.formatCurrency = function(amount) {
        return '$' + (amount || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
      };
      vm.maskCardNumber = function(cardNumber) {
        if (!cardNumber) return '****';
        return '****' + cardNumber.slice(-4);
      };
      vm.init();
    }]);
})();