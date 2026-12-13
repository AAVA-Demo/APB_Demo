(function() {
  'use strict';
  angular.module('creditCardApp').factory('aggregationService', [function() {
    return {
      computeKPIs: function(cards) {
        if (!cards || cards.length === 0) {
          return {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstandingAmount: 0
          };
        }
        return {
          totalMonthlySpend: cards.reduce(function(sum, card) { return sum + (card.monthlySpend || 0); }, 0),
          totalCreditLimit: cards.reduce(function(sum, card) { return sum + (card.creditLimit || 0); }, 0),
          totalAvailableCredit: cards.reduce(function(sum, card) { return sum + (card.availableCredit || 0); }, 0),
          totalOutstandingAmount: cards.reduce(function(sum, card) { return sum + (card.outstandingAmount || 0); }, 0)
        };
      },
      aggregateByCategoryAndMonth: function(transactions) {
        const categoryMap = {};
        const monthMap = {};
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = { category: txn.category, totalSpend: 0, transactionCount: 0 };
          }
          categoryMap[txn.category].totalSpend += txn.amount;
          categoryMap[txn.category].transactionCount++;
          const monthKey = new Date(txn.transactionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0 };
          }
          monthMap[monthKey].totalSpend += txn.amount;
        });
        return {
          categorySpend: Object.values(categoryMap),
          monthlyTrend: Object.values(monthMap)
        };
      }
    };
  }]);
})();