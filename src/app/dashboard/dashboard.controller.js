(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['CreditCardService', '$scope', function(CreditCardService, $scope) {
      const vm = this;
      vm.cards = [];
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      
      vm.init = function() {
        vm.loading = true;
        CreditCardService.getMockData()
          .then(data => {
            vm.cards = data.cards;
            vm.kpis = data.kpis;
            vm.loading = false;
          })
          .catch(error => {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      };
      
      vm.formatCurrency = function(amount) {
        return '$' + (amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      };
      
      vm.init();
    }]);
})();