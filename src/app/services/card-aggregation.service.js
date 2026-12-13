(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardAggregationService', ['$http', '$q', 'UserProfileFactory', 'TransactionService', 'AuthService', function($http, $q, UserProfileFactory, TransactionService, AuthService) {
      var self = this;
      var cachedCards = null;
      
      self.getAllCards = function() {
        if (cachedCards) {
          return $q.resolve(cachedCards);
        }
        var deferred = $q.defer();
        UserProfileFactory.getUserProfile().then(function(profile) {
          var cardIds = profile.cardIds;
          var mockCards = [
            {
              cardId: 'card1',
              cardNumber: '**** **** **** 1234',
              cardType: 'Visa Platinum',
              cardHolderName: 'John Doe',
              creditLimit: 20000,
              availableCredit: 14800,
              outstandingAmount: 5200,
              expiryDate: '12/25',
              isActive: true
            },
            {
              cardId: 'card2',
              cardNumber: '**** **** **** 5678',
              cardType: 'MasterCard Gold',
              cardHolderName: 'John Doe',
              creditLimit: 30000,
              availableCredit: 20949.25,
              outstandingAmount: 9050.75,
              expiryDate: '08/26',
              isActive: true
            },
            {
              cardId: 'card3',
              cardNumber: '**** **** **** 9012',
              cardType: 'Visa Signature',
              cardHolderName: 'John Doe',
              creditLimit: 15000,
              availableCredit: 12500,
              outstandingAmount: 2500,
              expiryDate: '03/27',
              isActive: true
            }
          ];
          return TransactionService.getTransactionsByCard(cardIds).then(function(transactions) {
            mockCards.forEach(function(card) {
              var cardTransactions = transactions.filter(function(t) { return t.cardId === card.cardId; });
              card.monthlyTrends = self.calculateMonthlyTrends(cardTransactions);
            });
            cachedCards = mockCards;
            deferred.resolve(mockCards);
          });
        }).catch(function(err) {
          deferred.reject(err);
        });
        return deferred.promise;
      };
      
      self.calculateMonthlyTrends = function(transactions) {
        var trends = {};
        transactions.forEach(function(t) {
          var month = t.transactionDate.substring(0, 7);
          if (!trends[month]) {
            trends[month] = {month: month, totalSpend: 0, transactionCount: 0};
          }
          trends[month].totalSpend += t.amount;
          trends[month].transactionCount++;
        });
        return Object.values(trends).sort(function(a, b) {
          return a.month < b.month ? -1 : 1;
        });
      };
      
      self.refreshCache = function() {
        cachedCards = null;
        return self.getAllCards();
      };
    }]);
})();