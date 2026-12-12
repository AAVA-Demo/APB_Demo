(function() {
  'use strict';
  angular.module('creditCardApp').controller('cardSelectionController', ['creditCardFactory', 'authService', '$scope', '$location', function(creditCardFactory, authService, $scope, $location) {
    const vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.loadCards = function() {
      vm.loading = true;
      creditCardFactory.fetchAllCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load credit cards. Please try again.';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.selectCard = function(cardId) {
      $location.path('/cards/' + cardId);
    };
    vm.loadCards();
  }]);
})();