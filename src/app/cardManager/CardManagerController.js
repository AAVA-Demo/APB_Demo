(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('CardManagerController', ['CreditCardDataService', 'TransactionService', 'UserProfileService', 'AuthService', '$scope', '$q', function(CreditCardDataService, TransactionService, UserProfileService, AuthService, $scope, $q) {
      var vm = this;
      vm.cards = [];
      vm.selectedCards = [];
      vm.loading = true;
      vm.error = null;
      vm.toggleCardSelection = function(card) {
        var idx = vm.selectedCards.indexOf(card.cardId);
        if (idx > -1) {
          vm.selectedCards.splice(idx, 1);
        } else {
          if (vm.selectedCards.length < 2) {
            vm.selectedCards.push(card.cardId);
          }
        }
      };
      vm.isCardSelected = function(cardId) {
        return vm.selectedCards.indexOf(cardId) !== -1;
      };
      function loadCards() {
        var userId = AuthService.getUserId();
        UserProfileService.getProfile(userId)
          .then(function(profile) {
            return CreditCardDataService.getCardsByIds(profile.linkedCards);
          })
          .then(function(cards) {
            var promises = cards.map(function(card) {
              return TransactionService.getCardSpend(card.cardId)
                .then(function(spendData) {
                  card.monthlySpend = spendData.monthlySpend;
                  card.utilizationRate = card.creditLimit > 0 ? ((card.currentBalance / card.creditLimit) * 100).toFixed(2) : 0;
                  return card;
                });
            });
            return $q.all(promises);
          })
          .then(function(enrichedCards) {
            vm.cards = enrichedCards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards';
            vm.loading = false;
          });
      }
      loadCards();
    }]);
})();