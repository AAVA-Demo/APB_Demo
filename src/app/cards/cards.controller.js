(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('CardsController', ['$scope', '$location', 'UserProfileService', 'CreditCardDataService', 'CardAggregationFactory', function($scope, $location, UserProfileService, CreditCardDataService, CardAggregationFactory) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.cards = [];
      vm.aggregatedMetrics = {};
      vm.selectedCard = null;
      vm.loadCards = function() {
        vm.loading = true;
        UserProfileService.fetchProfile().then(function(profile) {
          return CreditCardDataService.fetchCards(profile.linkedCards);
        }).then(function(cards) {
          vm.cards = cards;
          vm.aggregatedMetrics = CardAggregationFactory.aggregateMetrics(cards);
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Unable to load credit cards. Please try again.';
          vm.loading = false;
        });
      };
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        $location.path('/card/' + card.cardId);
      };
      vm.loadCards();
    }]);
})();