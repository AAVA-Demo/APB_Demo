(function() {
  'use strict';
  angular.module('creditCardApp').service('CardManagementService', ['CreditCardFactory', 'UserProfileFactory', '$q', function(CreditCardFactory, UserProfileFactory, $q) {
    this.getUserCards = function(userId) {
      var deferred = $q.defer();
      UserProfileFactory.fetchUserCardAssociations(userId).then(function(cardIds) {
        return CreditCardFactory.fetchCardDetails(cardIds);
      }).then(function(cards) {
        deferred.resolve(cards);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    this.sortCards = function(cards, sortBy) {
      return cards.sort(function(a, b) {
        if (sortBy === 'creditLimit') return b.creditLimit - a.creditLimit;
        if (sortBy === 'balance') return b.currentBalance - a.currentBalance;
        return 0;
      });
    };
    this.filterCardsByStatus = function(cards, status) {
      return cards.filter(function(card) { return card.status === status; });
    };
  }]);
})();