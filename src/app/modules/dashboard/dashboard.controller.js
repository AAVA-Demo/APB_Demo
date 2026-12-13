(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', 'AuthService', 'CreditCardDataService', 'KPICalculationService', function($scope, AuthService, CreditCardDataService, KPICalculationService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.kpis = null;
      vm.cards = [];
      var init = function() {
        AuthService.validateSession().then(function() {
          CreditCardDataService.getCardPortfolio().then(function(cards) {
            vm.cards = cards;
            vm.kpis = KPICalculationService.calculateKPIs(cards);
            vm.loading = false;
            $scope.$apply();
          }, function(error) {
            vm.error = 'Failed to load credit card data. Please try again.';
            vm.loading = false;
            $scope.$apply();
          });
        }, function(error) {
          vm.error = 'Authentication failed. Please log in.';
          vm.loading = false;
          $scope.$apply();
        });
      };
      init();
    }]);
})();