(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardListController', ['$scope', '$location', 'CardManagementService', function($scope, $location, CardManagementService) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.selectCard = function(cardId) {
        CardManagementService.setSelectedCard(cardId);
        $location.path('/cards/' + cardId);
      };
      CardManagementService.getAllCards()
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards';
          vm.loading = false;
        });
    }]);
})();