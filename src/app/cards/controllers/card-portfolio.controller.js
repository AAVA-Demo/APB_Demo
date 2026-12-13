(function() {
  'use strict';
  angular.module('app.cards')
    .controller('CardPortfolioController', ['$scope', '$location', 'CardRepositoryService', 'UserProfileService', 'CardSpendAnalysisFactory', function($scope, $location, CardRepositoryService, UserProfileService, CardSpendAnalysisFactory) {
      const vm = this;
      vm.cards = [];
      vm.isLoading = false;
      vm.error = null;
      vm.selectedCards = [];
      vm.comparisonMode = false;
      vm.loadCards = function() {
        vm.isLoading = true;
        vm.error = null;
        UserProfileService.getUserProfile()
          .then(function(userProfile) {
            return CardRepositoryService.getCardsByUserId(userProfile.userId);
          })
          .then(function(cards) {
            vm.cards = cards.map(function(card) {
              card.spendSummary = CardSpendAnalysisFactory.calculateSpendSummary(card);
              return card;
            });
            vm.isLoading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.isLoading = false;
          });
      };
      vm.selectCard = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.toggleCardSelection = function(card) {
        const index = vm.selectedCards.indexOf(card);
        if (index > -1) {
          vm.selectedCards.splice(index, 1);
        } else {
          vm.selectedCards.push(card);
        }
      };
      vm.compareCards = function() {
        if (vm.selectedCards.length > 1) {
          vm.comparisonMode = true;
          vm.comparisonData = CardSpendAnalysisFactory.compareCards(vm.selectedCards);
        }
      };
      vm.exitComparison = function() {
        vm.comparisonMode = false;
        vm.selectedCards = [];
      };
      vm.loadCards();
    }]);
})();