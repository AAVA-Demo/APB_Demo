(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['$scope', 'CreditCardService', 'AuthService', function($scope, CreditCardService, AuthService) {
      var vm = this;
      vm.kpis = {
        totalMonthlySpend: 0,
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        totalOutstanding: 0
      };
      vm.creditCards = [];
      vm.isLoading = true;
      vm.error = null;
      vm.user = AuthService.getUser();
      vm.init = function() {
        vm.isLoading = true;
        CreditCardService.getMockCreditCards().then(function(cards) {
          vm.creditCards = cards;
          vm.aggregateKPIs();
          vm.isLoading = false;
        }, function(error) {
          vm.error = 'Failed to load credit card data. Please try again.';
          vm.isLoading = false;
        });
      };
      vm.aggregateKPIs = function() {
        vm.kpis.totalMonthlySpend = 0;
        vm.kpis.totalCreditLimit = 0;
        vm.kpis.totalAvailableCredit = 0;
        vm.kpis.totalOutstanding = 0;
        angular.forEach(vm.creditCards, function(card) {
          vm.kpis.totalMonthlySpend += card.monthlySpend;
          vm.kpis.totalCreditLimit += card.creditLimit;
          vm.kpis.totalAvailableCredit += card.availableCredit;
          vm.kpis.totalOutstanding += card.outstandingAmount;
        });
      };
      vm.onRefresh = function() {
        vm.init();
      };
      vm.init();
      $scope.vm = vm;
    }]);
})();