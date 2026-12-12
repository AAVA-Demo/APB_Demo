(function() {
  'use strict';
  angular.module('dashboardModule')
    .factory('CreditCardAggregatorFactory', ['CreditCardAPIService', '$q', CreditCardAggregatorFactory]);
  function CreditCardAggregatorFactory(CreditCardAPIService, $q) {
    var factory = {
      fetchAllCards: fetchAllCards
    };
    return factory;
    function fetchAllCards() {
      return CreditCardAPIService.getAllCreditCards()
        .then(function(cards) {
          return cards.map(function(card) {
            return {
              cardId: card.cardId,
              cardNumber: maskCardNumber(card.cardNumber),
              cardHolderName: card.cardHolderName,
              cardType: card.cardType,
              bankName: card.bankName || 'Unknown Bank',
              creditLimit: card.creditLimit,
              currentBalance: card.currentBalance,
              availableCredit: card.availableCredit,
              outstandingAmount: card.outstandingAmount,
              expiryDate: card.expiryDate,
              lastUpdated: new Date()
            };
          });
        })
        .catch(function(error) {
          console.error('Credit Card Aggregator Factory Error:', error);
          return $q.reject(error);
        });
    }
    function maskCardNumber(cardNumber) {
      if (!cardNumber || cardNumber.length < 4) return '****';
      return '**** **** **** ' + cardNumber.slice(-4);
    }
  }
})();