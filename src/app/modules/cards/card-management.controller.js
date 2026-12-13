(function() {
  'use strict';
  angular.module('multiCardManagement')
    .controller('CardManagementController', ['$scope', '$routeParams', 'CardService', 'UserProfileService', function($scope, $routeParams, CardService, UserProfileService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.compareMode = false;
      vm.selectedForCompare = [];
      vm.comparisonMetrics = null;
      vm.init = function() {
        vm.loadCards();
        if ($routeParams.cardId) {
          vm.loadCardDetail($routeParams.cardId);
        }
      };
      vm.loadCards = function() {
        vm.loading = true;
        vm.error = null;
        UserProfileService.getUserCards()
          .then(function(userCards) {
            var cardIds = userCards.map(function(uc) { return uc.cardId; });
            return CardService.getCardDetails(cardIds);
          })
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load cards. Please try again.';
            vm.loading = false;
          });
      };
      vm.loadCardDetail = function(cardId) {
        CardService.getCardDetails([cardId])
          .then(function(cards) {
            vm.selectedCard = cards[0];
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details.';
          });
      };
      vm.setSelectedCard = function(card) {
        vm.selectedCard = card;
      };
      vm.toggleCompareMode = function() {
        vm.compareMode = !vm.compareMode;
        if (!vm.compareMode) {
          vm.selectedForCompare = [];
          vm.comparisonMetrics = null;
        }
      };
      vm.toggleCardForCompare = function(card) {
        var index = vm.selectedForCompare.indexOf(card);
        if (index > -1) {
          vm.selectedForCompare.splice(index, 1);
        } else {
          vm.selectedForCompare.push(card);
        }
      };
      vm.compareCards = function() {
        if (vm.selectedForCompare.length < 2) {
          alert('Please select at least 2 cards to compare.');
          return;
        }
        vm.comparisonMetrics = {
          cards: vm.selectedForCompare,
          metrics: {
            utilizationRate: vm.selectedForCompare.map(function(c) {
              return ((c.creditLimit - c.availableCredit) / c.creditLimit * 100).toFixed(2);
            }),
            monthlySpend: vm.selectedForCompare.map(function(c) { return c.monthlySpend; }),
            availableCredit: vm.selectedForCompare.map(function(c) { return c.availableCredit; })
          }
        };
      };
      vm.init();
    }]);
})();