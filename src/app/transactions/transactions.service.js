(function() {
  'use strict';
  angular.module('creditCardApp.transactions').service('TransactionsService', ['TransactionService', 'CreditCardDataFactory', '$q', function(TransactionService, CreditCardDataFactory, $q) {
    var self = this;
    self.getAllTransactionsWithCards = function() {
      return $q.all({
        transactions: TransactionService.getAllTransactions(),
        cards: CreditCardDataFactory.getAllCards()
      }).then(function(results) {
        var cardMap = {};
        results.cards.forEach(function(card) {
          cardMap[card.cardId] = card;
        });
        results.transactions.forEach(function(txn) {
          txn.cardInfo = cardMap[txn.cardId];
        });
        return results.transactions;
      });
    };
    self.filterByCard = function(transactions, cardId) {
      if (!cardId) return transactions;
      return transactions.filter(function(txn) { return txn.cardId === cardId; });
    };
  }]);
})();