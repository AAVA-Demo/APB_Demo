(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardListController', ['$scope', '$location', 'CardService', 'CardComparisonFactory', 'CardModel', function($scope, $location, CardService, CardComparisonFactory, CardModel) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.comparisonData = [];
      vm.init = function() {
        CardService.getAllCards().then(function(response) {
          vm.cards = response.cards.map(function(cardData) {
            return new CardModel(cardData);
          });
          vm.comparisonData = CardComparisonFactory.compareCards(vm.cards);
          $scope.cards = vm.cards;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load credit cards';
          vm.loading = false;
        });
      };
      vm.selectCard = function(card) {
        $location.path('/cards/' + card.cardId);
      };
      vm.getBestCard = function(criteria) {
        return CardComparisonFactory.findBestCard(vm.cards, criteria);
      };
      vm.init();
    }]);
})();