(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardListController', ['$scope', '$location', 'CardApiService', 'UserProfileService', 'CardAggregatorFactory', function($scope, $location, CardApiService, UserProfileService, CardAggregatorFactory) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCards = [];
      vm.sortBy = 'cardNumber';
      vm.filterText = '';
      function loadCards() {
        vm.loading = true;
        vm.error = null;
        UserProfileService.getRegisteredCards()
          .then(function(cardIds) {
            return CardApiService.getCardsByIds(cardIds);
          })
          .then(function(rawCards) {
            vm.cards = CardAggregatorFactory.normalizeCards(rawCards);
            vm.loading = false;
          })
          .catch(function(err) {
            vm.error = 'Failed to load cards. Please try again.';
            vm.loading = false;
            console.error('Card list load error:', err);
          });
      }
      vm.viewCardDetail = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.toggleCardSelection = function(card) {
        var idx = vm.selectedCards.indexOf(card.cardId);
        if (idx > -1) {
          vm.selectedCards.splice(idx, 1);
        } else {
          vm.selectedCards.push(card.cardId);
        }
      };
      vm.compareCards = function() {
        if (vm.selectedCards.length >= 2) {
          $location.path('/cards/compare').search({ids: vm.selectedCards.join(',')});
        }
      };
      vm.getFilteredCards = function() {
        if (!vm.filterText) return vm.cards;
        var filter = vm.filterText.toLowerCase();
        return vm.cards.filter(function(card) {
          return card.cardNumber.toLowerCase().includes(filter) ||
                 card.cardType.toLowerCase().includes(filter) ||
                 card.issuer.toLowerCase().includes(filter);
        });
      };
      loadCards();
      $scope.$on('cards:updated', function() {
        loadCards();
      });
    }]);
})();