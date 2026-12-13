(function() {
  'use strict';
  angular.module('creditCard.dashboard').controller('DashboardController', ['$scope', 'CreditCardDataFactory', 'KPIService', 'AuthService', function($scope, CreditCardDataFactory, KPIService, AuthService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.cards = [];
    vm.kpis = {};
    vm.init = function() {
      AuthService.validateSession().then(function() {
        return CreditCardDataFactory.fetchCreditCards();
      }).then(function(cards) {
        vm.cards = cards;
        vm.kpis = KPIService.calculateKPIs(cards);
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.formatCurrency = function(amount) {
      return '$' + (amount || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    };
    vm.maskCardNumber = function(cardNumber) {
      if (!cardNumber) return '****';
      return '**** **** **** ' + cardNumber.slice(-4);
    };
    vm.init();
  }]);
})();