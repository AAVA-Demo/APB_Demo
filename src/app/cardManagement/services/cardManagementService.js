(function() {
  'use strict';
  angular.module('cardManagement.module')
    .service('cardManagementService', ['userProfileFactory', 'creditCardDataFactory', 'transactionFactory', '$q', function(userProfileFactory, creditCardDataFactory, transactionFactory, $q) {
      let cachedCards = [];
      this.getUserCards = function(userId) {
        return userProfileFactory.getRegisteredCards(userId)
          .then(cardIds => {
            const promises = cardIds.map(cardId => {
              return $q.all({
                details: creditCardDataFactory.getCardDetails(cardId),
                transactions: transactionFactory.getCardTransactions(cardId)
              }).then(results => {
                const card = results.details;
                const transactions = results.transactions || [];
                const monthlySpend = transactions.reduce((sum, txn) => sum + (txn.amount || 0), 0);
                const categoryBreakdown = this._calculateCategoryBreakdown(transactions);
                card.currentMonthSpend = monthlySpend;
                card.utilizationPercentage = card.creditLimit > 0 ? ((card.creditLimit - card.availableCredit) / card.creditLimit * 100).toFixed(2) : 0;
                card.spendAnalysis = {
                  cardId: card.cardId,
                  monthlySpend: monthlySpend,
                  categoryBreakdown: categoryBreakdown,
                  transactionCount: transactions.length,
                  lastTransactionDate: transactions.length > 0 ? new Date(Math.max(...transactions.map(t => new Date(t.date)))) : null
                };
                return card;
              });
            });
            return $q.all(promises);
          })
          .then(cards => {
            cachedCards = cards;
            return cards;
          });
      };
      this._calculateCategoryBreakdown = function(transactions) {
        const breakdown = {};
        transactions.forEach(txn => {
          const category = txn.category || 'Miscellaneous';
          if (!breakdown[category]) {
            breakdown[category] = 0;
          }
          breakdown[category] += txn.amount;
        });
        return Object.keys(breakdown).map(category => ({
          category: category,
          amount: breakdown[category]
        }));
      };
      this.getCardById = function(cardId) {
        return cachedCards.find(card => card.cardId === cardId) || null;
      };
      this.getCachedCards = function() {
        return cachedCards;
      };
    }]);
})();