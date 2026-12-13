(function() {
  'use strict';
  angular.module('creditCardApp.transactions')
    .service('TransactionAggregator', ['TransactionDataService', 'CreditCardService', '$q', function(TransactionDataService, CreditCardService, $q) {
      var self = this;
      
      self.getTransactions = function(userId, page, pageSize) {
        var transactionsPromise = TransactionDataService.fetchTransactions(userId, page, pageSize);
        var cardsPromise = CreditCardService.getCards(userId);
        
        return $q.all([transactionsPromise, cardsPromise]).then(function(results) {
          var transactionData = results[0];
          var cards = results[1];
          var cardMap = {};
          
          cards.forEach(function(card) {
            cardMap[card.cardId] = card;
          });
          
          var enrichedTransactions = transactionData.transactions.map(function(txn) {
            var card = cardMap[txn.cardId];
            return angular.extend({}, txn, {
              cardNumber: card ? card.cardNumber : 'Unknown',
              cardType: card ? card.cardType : 'Unknown'
            });
          });
          
          return {
            transactions: enrichedTransactions,
            totalCount: transactionData.totalCount,
            pageSize: transactionData.pageSize,
            currentPage: transactionData.currentPage,
            totalPages: Math.ceil(transactionData.totalCount / transactionData.pageSize)
          };
        });
      };
    }]);
})();