(function() {
  'use strict';
  angular.module('creditCardApp').controller('cardManagementController', ['$scope', '$location', 'authService', 'cardRepositoryService', 'externalCardInfoService', 'cardAnalyticsService', function($scope, $location, authService, cardRepositoryService, externalCardInfoService, cardAnalyticsService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCards = [];
    vm.loading = true;
    vm.error = null;
    vm.comparisonData = null;
    function init() {
      authService.verifyUser().then(function(user) {
        return cardRepositoryService.fetchUserCards(user.userId || 'user123');
      }).then(function(cards) {
        vm.cards = cardAnalyticsService.calculateUtilization(cards);
        var metadataPromises = vm.cards.map(function(card) {
          return externalCardInfoService.getCardMetadata(card.cardId).then(function(metadata) {
            card.metadata = metadata;
            return card;
          });
        });
        return Promise.all(metadataPromises);
      }).then(function(enrichedCards) {
        vm.cards = enrichedCards;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load cards';
        vm.loading = false;
      });
    }
    init();
    vm.toggleCardSelection = function(card) {
      var idx = vm.selectedCards.indexOf(card.cardId);
      if (idx > -1) {
        vm.selectedCards.splice(idx, 1);
      } else {
        vm.selectedCards.push(card.cardId);
      }
    };
    vm.isCardSelected = function(card) {
      return vm.selectedCards.indexOf(card.cardId) > -1;
    };
    vm.compareCards = function() {
      if (vm.selectedCards.length < 2) {
        alert('Please select at least 2 cards to compare');
        return;
      }
      cardAnalyticsService.compareCards(vm.selectedCards).then(function(comparison) {
        vm.comparisonData = comparison;
        $location.path('/cards/compare');
      });
    };
    vm.viewCardDetails = function(cardId) {
      cardAnalyticsService.getCardAnalytics(cardId).then(function(analytics) {
        vm.selectedCardAnalytics = analytics;
      });
    };
  }]);
})();