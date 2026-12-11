(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIAggregationService', ['CreditCardFactory', '$http', '$q', function(CreditCardFactory, $http, $q) {
    this.aggregateKPIs = function(userId) {
      var deferred = $q.defer();
      CreditCardFactory.fetchCardData(userId).then(function(cards) {
        var kpiData = {
          userId: userId,
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          cards: [],
          lastRefreshed: new Date()
        };
        cards.forEach(function(card) {
          kpiData.monthlySpend += card.monthlySpend;
          kpiData.totalCreditLimit += card.creditLimit;
          kpiData.availableCredit += card.availableCredit;
          kpiData.outstandingAmount += card.outstandingAmount;
          kpiData.cards.push({
            cardId: card.cardId,
            cardType: card.cardType,
            creditLimit: card.creditLimit,
            currentBalance: card.currentBalance,
            availableCredit: card.availableCredit
          });
        });
        deferred.resolve(kpiData);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();