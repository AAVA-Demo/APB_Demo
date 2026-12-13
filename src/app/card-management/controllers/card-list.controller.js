(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardListController', ['CardManagementService', '$scope', '$location', function(CardManagementService, $scope, $location) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.loadCards = function() {
        vm.loading = true;
        CardManagementService.loadAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
          });
      };
      vm.selectCard = function(cardId) {
        CardManagementService.selectCard(cardId);
        $location.path('/cards/' + cardId);
      };
      vm.loadCards();
    }]);
})();