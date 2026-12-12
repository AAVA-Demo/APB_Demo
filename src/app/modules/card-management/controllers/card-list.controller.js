(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardListController', ['CardManagementService', '$scope', '$filter', function(CardManagementService, $scope, $filter) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.loadCards = function() {
        CardManagementService.getAllCards().then(
          function(data) {
            vm.cards = data;
            vm.loading = false;
          },
          function(error) {
            vm.error = 'Failed to load cards';
            vm.loading = false;
          }
        );
      };
      vm.selectCard = function(card) {
        vm.cards.forEach(function(c) {
          c.isSelected = false;
        });
        card.isSelected = true;
        vm.selectedCard = card;
        $scope.$broadcast('card:selected', card);
      };
      vm.loadCards();
    }]);
  angular.module('creditCard.management').controller('CardListController').$inject = ['CardManagementService', '$scope', '$filter'];
})();