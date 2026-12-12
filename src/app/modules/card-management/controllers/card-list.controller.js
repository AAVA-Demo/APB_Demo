(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardListController', ['$scope', '$location', 'CardDataService', function($scope, $location, CardDataService) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCards = [];
      vm.navigateToCardDetails = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.toggleCardSelection = function(card) {
        var index = vm.selectedCards.indexOf(card);
        if (index > -1) {
          vm.selectedCards.splice(index, 1);
        } else {
          vm.selectedCards.push(card);
        }
      };
      vm.isCardSelected = function(card) {
        return vm.selectedCards.indexOf(card) > -1;
      };
      function init() {
        CardDataService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load credit cards.';
          vm.loading = false;
        });
      }
      init();
    }]);
})();