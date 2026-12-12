(function() {
  'use strict';
  angular.module('creditCardModule')
    .controller('cardListController', ['$scope', '$filter', '$location', 'cardManagementService', function($scope, $filter, $location, cardManagementService) {
      const vm = this;
      vm.cards = [];
      vm.filteredCards = [];
      vm.loading = true;
      vm.error = null;
      vm.searchText = '';
      vm.selectedCardType = '';
      function loadCards() {
        vm.loading = true;
        cardManagementService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.filteredCards = cards;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(err) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
          });
      }
      loadCards();
      vm.filterCards = function() {
        let filtered = vm.cards;
        if (vm.searchText) {
          filtered = $filter('filter')(filtered, vm.searchText);
        }
        if (vm.selectedCardType) {
          filtered = $filter('filter')(filtered, {cardType: vm.selectedCardType});
        }
        vm.filteredCards = filtered;
      };
      vm.viewCardDetails = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.refresh = loadCards;
    }]);
})();