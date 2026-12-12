(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('CardListController', ['$scope', 'CreditCardService', function($scope, CreditCardService) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.init = function() {
        vm.loadCards();
      };
      vm.loadCards = function() {
        CreditCardService.getCards().then(function(cards) {
          vm.cards = cards;
          $scope.$apply();
        }).catch(function(error) {
          console.error('Error loading cards:', error);
        });
      };
      vm.selectCard = function(card) {
        vm.selectedCard = card;
      };
      vm.init();
    }]);
})();