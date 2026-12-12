(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardManagementController', ['$scope', 'CreditCardDataFactory', 'CardSelectionService', 'AuthFactory', function($scope, CreditCardDataFactory, CardSelectionService, AuthFactory) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCard = null;
      function loadCards() {
        vm.loading = true;
        vm.error = null;
        AuthFactory.validateSession()
          .then(function() {
            return CreditCardDataFactory.getAllCards();
          })
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
          });
      }
      loadCards();
      vm.onCardSelect = function(card) {
        vm.selectedCard = card;
      };
      vm.refresh = function() {
        CreditCardDataFactory.clearCache();
        loadCards();
      };
    }]);
})();