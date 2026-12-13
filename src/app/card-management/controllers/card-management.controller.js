(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['$scope', 'CardService', 'PortfolioService', 'AuthService', function($scope, CardService, PortfolioService, AuthService) {
      const vm = this;
      vm.cards = [];
      vm.portfolio = {};
      vm.loading = true;
      vm.error = null;
      function loadCards() {
        AuthService.validateSession()
          .then(function() {
            return CardService.getAllCards();
          })
          .then(function(cards) {
            vm.cards = cards;
            return PortfolioService.getPortfolioOverview();
          })
          .then(function(portfolio) {
            vm.portfolio = portfolio;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards.';
            vm.loading = false;
          });
      }
      loadCards();
    }]);
})();