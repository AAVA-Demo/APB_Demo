(function() {
  'use strict';
  angular.module('transactionModule')
    .service('transactionService', ['transactionDataFactory', 'creditCardService', '$q', function(transactionDataFactory, creditCardService, $q) {
      var self = this;

      self.getTransactions = function(page, size, filter) {
        return transactionDataFactory.fetchTransactions(page, size, filter)
          .then(function(response) {
            var cardIds = [];
            response.transactions.forEach(function(txn) {
              if (cardIds.indexOf(txn.cardId) === -1) {
                cardIds.push(txn.cardId);
              }
            });
            var cardPromises = cardIds.map(function(cardId) {
              return creditCardService.getCardById(cardId);
            });
            return $q.all(cardPromises)
              .then(function(cards) {
                var cardMap = {};
                cards.forEach(function(card) {
                  cardMap[card.cardId] = card;
                });
                response.transactions.forEach(function(txn) {
                  if (cardMap[txn.cardId]) {
                    txn.cardNumber = cardMap[txn.cardId].cardNumber;
                    txn.cardType = cardMap[txn.cardId].cardType;
                  }
                });
                return response;
              });
          });
      };

      self.getTransactionById = function(transactionId) {
        return transactionDataFactory.fetchTransactionById(transactionId)
          .then(function(transaction) {
            return creditCardService.getCardById(transaction.cardId)
              .then(function(card) {
                transaction.cardNumber = card.cardNumber;
                transaction.cardType = card.cardType;
                return transaction;
              });
          });
      };
    }]);
})();