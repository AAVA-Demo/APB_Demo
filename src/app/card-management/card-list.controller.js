(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardListController', ['$scope', '$location', 'CardService', function($scope, $location, CardService) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.navigateToDetail = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      function loadCards() {
        vm.loading = true;
        CardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
          });
      }
      loadCards();
    }]);
})();