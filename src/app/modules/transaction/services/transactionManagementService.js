(function() {
  'use strict';
  angular.module('transactionModule').service('TransactionManagementService', ['TransactionDataFactory', 'CreditCardFactory', '$q', function(TransactionDataFactory, CreditCardFactory, $q) {
    var self = this;
    this.getTransactions = function(filterCriteria, pagination) {
      return TransactionDataFactory.fetchTransactions(filterCriteria, pagination).then(function(response) {
        var transactions = response.transactions || response;
        var cardIds = transactions.map(function(t) { return t.cardId; }).filter(function(id, idx, arr) { return arr.indexOf(id) === idx; });
        return CreditCardFactory.getCardMetadata(cardIds).then(function(cards) {
          var cardMap = {};
          cards.forEach(function(card) {
            cardMap[card.cardId] = card;
          });
          transactions.forEach(function(txn) {
            if (cardMap[txn.cardId]) {
              txn.cardName = cardMap[txn.cardId].cardName;
              txn.cardType = cardMap[txn.cardId].cardType;
            }
          });
          return {
            transactions: transactions,
            pagination: response.pagination || pagination
          };
        });
      });
    };
    this.getTransactionById = function(transactionId) {
      return TransactionDataFactory.fetchTransactionById(transactionId).then(function(transaction) {
        return CreditCardFactory.getCardMetadata([transaction.cardId]).then(function(cards) {
          if (cards.length) {
            transaction.cardName = cards[0].cardName;
            transaction.cardType = cards[0].cardType;
          }
          return transaction;
        });
      });
    };
  }]);
})();