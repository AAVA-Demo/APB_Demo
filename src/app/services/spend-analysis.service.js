(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SpendAnalysisService', ['TransactionDataFactory', '$q', function(TransactionDataFactory, $q) {
      this.getCardWiseAnalysis = function(cardIds) {
        const promises = cardIds.map(cardId => {
          return TransactionDataFactory.getCardTransactions(cardId).then(function(response) {
            const transactions = response.data;
            const monthlySpend = transactions.reduce((sum, txn) => sum + txn.amount, 0);
            const categoryMap = {};
            transactions.forEach(txn => {
              if (!categoryMap[txn.category]) {
                categoryMap[txn.category] = 0;
              }
              categoryMap[txn.category] += txn.amount;
            });
            let topCategory = '';
            let maxAmount = 0;
            Object.keys(categoryMap).forEach(cat => {
              if (categoryMap[cat] > maxAmount) {
                maxAmount = categoryMap[cat];
                topCategory = cat;
              }
            });
            return {
              cardId: cardId,
              monthlySpend: monthlySpend,
              transactionCount: transactions.length,
              topCategory: topCategory
            };
          });
        });
        return $q.all(promises);
      };
      this.calculateUtilization = function(card) {
        return card.creditLimit > 0 ? ((card.outstandingBalance / card.creditLimit) * 100).toFixed(2) : 0;
      };
    }]);
})();