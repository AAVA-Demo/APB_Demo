(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .controller('CardListController', ['$scope', '$filter', 'CardService', function($scope, $filter, CardService) {
      var vm = this;
      vm.cards = [];
      vm.filteredCards = [];
      vm.loading = true;
      vm.error = null;
      vm.filterText = '';
      vm.selectedCard = null;
      
      function init() {
        CardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.filteredCards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card data';
            vm.loading = false;
          });
      }
      
      vm.applyFilter = function(filterText) {
        if (!filterText) {
          vm.filteredCards = vm.cards;
        } else {
          vm.filteredCards = $filter('filter')(vm.cards, filterText);
        }
      };
      
      vm.selectCard = function(card) {
        vm.selectedCard = card;
      };
      
      init();
    }]);
})();