(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('CardAnalyticsService', ['CreditCardAPIService', '$filter', '$q', CardAnalyticsService]);
  function CardAnalyticsService(CreditCardAPIService, $filter, $q) {
    var service = {
      getCardSpendAnalysis: getCardSpendAnalysis
    };
    return service;
    function getCardSpendAnalysis(cardId) {
      return CreditCardAPIService.getCardTransactions(cardId)
        .then(function(transactions) {
          var currentMonth = new Date().getMonth();
          var currentYear = new Date().getFullYear();
          var currentMonthTxns = transactions.filter(function(txn) {
            var txnDate = new Date(txn.transactionDate);
            return txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear;
          });
          var currentMonthSpend = currentMonthTxns.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
          var monthlyTrends = calculateMonthlyTrends(transactions);
          var topCategories = calculateTopCategories(transactions);
          return {
            cardId: cardId,
            currentMonthSpend: currentMonthSpend,
            monthlyTrends: monthlyTrends,
            topCategories: topCategories,
            transactionCount: transactions.length
          };
        })
        .catch(function(error) {
          console.error('Card Analytics Service Error:', error);
          return $q.reject(error);
        });
    }
    function calculateMonthlyTrends(transactions) {
      var monthMap = {};
      transactions.forEach(function(txn) {
        var date = new Date(txn.transactionDate);
        var monthKey = date.getFullYear() + '-' + (date.getMonth() + 1);
        if (!monthMap[monthKey]) {
          monthMap[monthKey] = 0;
        }
        monthMap[monthKey] += txn.amount;
      });
      return Object.keys(monthMap).map(function(key) {
        return { month: key, spend: monthMap[key] };
      }).sort(function(a, b) { return a.month.localeCompare(b.month); });
    }
    function calculateTopCategories(transactions) {
      var categoryMap = {};
      transactions.forEach(function(txn) {
        var cat = txn.category || 'Miscellaneous';
        if (!categoryMap[cat]) {
          categoryMap[cat] = 0;
        }
        categoryMap[cat] += txn.amount;
      });
      return Object.keys(categoryMap).map(function(key) {
        return { category: key, amount: categoryMap[key] };
      }).sort(function(a, b) { return b.amount - a.amount; }).slice(0, 5);
    }
  }
})();