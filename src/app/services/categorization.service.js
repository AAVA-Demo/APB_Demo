(function() {
  'use strict';
  angular.module('creditCardApp').factory('CategorizationService', [function() {
    const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    return {
      aggregateByCategory: function(transactions) {
        if (!transactions || !Array.isArray(transactions)) {
          return [];
        }
        const categoryMap = {};
        CATEGORIES.forEach(function(cat) {
          categoryMap[cat] = 0;
        });
        transactions.forEach(function(txn) {
          const cat = txn.category || 'Miscellaneous';
          if (categoryMap.hasOwnProperty(cat)) {
            categoryMap[cat] += txn.amount;
          } else {
            categoryMap['Miscellaneous'] += txn.amount;
          }
        });
        return CATEGORIES.map(function(cat) {
          return { category: cat, totalSpend: categoryMap[cat] };
        });
      },
      aggregateByMonth: function(transactions) {
        if (!transactions || !Array.isArray(transactions)) {
          return [];
        }
        const monthMap = {};
        transactions.forEach(function(txn) {
          const date = new Date(txn.date);
          const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = 0;
          }
          monthMap[monthKey] += txn.amount;
        });
        return Object.keys(monthMap).sort().map(function(month) {
          return { month: month, totalSpend: monthMap[month] };
        });
      },
      aggregateByCard: function(transactions) {
        if (!transactions || !Array.isArray(transactions)) {
          return [];
        }
        const cardMap = {};
        transactions.forEach(function(txn) {
          if (!cardMap[txn.cardId]) {
            cardMap[txn.cardId] = { cardId: txn.cardId, cardName: txn.cardName, totalSpend: 0 };
          }
          cardMap[txn.cardId].totalSpend += txn.amount;
        });
        return Object.values(cardMap);
      }
    };
  }]);
})();