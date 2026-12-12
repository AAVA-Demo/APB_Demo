(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SpendingAggregationService', SpendingAggregationService);
  SpendingAggregationService.$inject = ['CategoryService'];
  function SpendingAggregationService(CategoryService) {
    const service = {
      aggregate: aggregate
    };
    return service;
    function aggregate(transactions) {
      if (!transactions || !Array.isArray(transactions) || transactions.length === 0) {
        return {
          monthlyTrends: [],
          categoryBreakdown: [],
          cardWiseSpend: [],
          totalTransactions: 0,
          dateRange: { startDate: null, endDate: null }
        };
      }
      const monthlyMap = {};
      const categoryMap = {};
      const cardMap = {};
      let totalSpend = 0;
      let minDate = null;
      let maxDate = null;
      transactions.forEach(function(txn) {
        const amount = txn.amount || 0;
        const date = new Date(txn.date);
        const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        const category = txn.category || CategoryService.categorize(txn);
        const cardId = txn.cardId;
        monthlyMap[monthKey] = (monthlyMap[monthKey] || 0) + amount;
        categoryMap[category] = (categoryMap[category] || 0) + amount;
        cardMap[cardId] = cardMap[cardId] || { cardId: cardId, cardName: txn.cardName || cardId, totalSpend: 0 };
        cardMap[cardId].totalSpend += amount;
        totalSpend += amount;
        if (!minDate || date < minDate) minDate = date;
        if (!maxDate || date > maxDate) maxDate = date;
      });
      const monthlyTrends = Object.keys(monthlyMap).sort().map(function(month) {
        return { month: month, totalSpend: monthlyMap[month] };
      });
      const categoryBreakdown = Object.keys(categoryMap).map(function(category) {
        const amount = categoryMap[category];
        return {
          category: category,
          amount: amount,
          percentage: totalSpend > 0 ? (amount / totalSpend * 100).toFixed(2) : 0
        };
      });
      const cardWiseSpend = Object.values(cardMap);
      return {
        monthlyTrends: monthlyTrends,
        categoryBreakdown: categoryBreakdown,
        cardWiseSpend: cardWiseSpend,
        totalTransactions: transactions.length,
        dateRange: { startDate: minDate, endDate: maxDate }
      };
    }
  }
})();