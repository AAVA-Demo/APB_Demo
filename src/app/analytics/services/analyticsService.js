(function() {
  'use strict';
  angular.module('analytics.module').service('analyticsService', AnalyticsService);
  AnalyticsService.$inject = ['transactionDataFactory', 'dashboardFactory', 'categorizationService', '$q'];
  function AnalyticsService(transactionDataFactory, dashboardFactory, categorizationService, $q) {
    var vm = this;
    vm.getSpendingAnalytics = getSpendingAnalytics;
    vm.getFilteredAnalytics = getFilteredAnalytics;
    function getSpendingAnalytics(dateRange) {
      return $q.all({
        transactions: transactionDataFactory.getTransactions(dateRange),
        aggregatedData: dashboardFactory.getAggregatedData()
      }).then(function(results) {
        var categorizedData = categorizationService.categorizeTransactions(results.transactions);
        var categorySummaries = computeCategorySummaries(categorizedData);
        var monthlyTrends = computeMonthlyTrends(categorizedData);
        var cardSpends = computeCardSpends(categorizedData);
        return {
          categorySummaries: categorySummaries,
          monthlyTrends: monthlyTrends,
          cardSpends: cardSpends
        };
      }).catch(function(err) {
        return $q.reject(err);
      });
    }
    function getFilteredAnalytics(category) {
      return transactionDataFactory.getTransactions({}).then(function(transactions) {
        var filtered = transactions.filter(function(txn) {
          return txn.category === category;
        });
        var categorizedData = categorizationService.categorizeTransactions(filtered);
        var categorySummaries = computeCategorySummaries(categorizedData);
        var monthlyTrends = computeMonthlyTrends(categorizedData);
        var cardSpends = computeCardSpends(categorizedData);
        return {
          categorySummaries: categorySummaries,
          monthlyTrends: monthlyTrends,
          cardSpends: cardSpends
        };
      });
    }
    function computeCategorySummaries(transactions) {
      var summaries = {};
      var total = 0;
      angular.forEach(transactions, function(txn) {
        var cat = txn.category || 'Miscellaneous';
        if (!summaries[cat]) {
          summaries[cat] = {category: cat, totalSpend: 0, transactionCount: 0};
        }
        summaries[cat].totalSpend += txn.amount;
        summaries[cat].transactionCount += 1;
        total += txn.amount;
      });
      var result = [];
      angular.forEach(summaries, function(summary) {
        summary.percentage = total > 0 ? (summary.totalSpend / total * 100).toFixed(2) : 0;
        result.push(summary);
      });
      return result;
    }
    function computeMonthlyTrends(transactions) {
      var trends = {};
      angular.forEach(transactions, function(txn) {
        var date = new Date(txn.transactionDate);
        var monthKey = date.getFullYear() + '-' + ('0' + (date.getMonth() + 1)).slice(-2);
        if (!trends[monthKey]) {
          trends[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
        }
        trends[monthKey].totalSpend += txn.amount;
        var cat = txn.category || 'Miscellaneous';
        if (!trends[monthKey].categoryBreakdown[cat]) {
          trends[monthKey].categoryBreakdown[cat] = {category: cat, totalSpend: 0, transactionCount: 0};
        }
        trends[monthKey].categoryBreakdown[cat].totalSpend += txn.amount;
        trends[monthKey].categoryBreakdown[cat].transactionCount += 1;
      });
      var result = [];
      angular.forEach(trends, function(trend) {
        var breakdown = [];
        angular.forEach(trend.categoryBreakdown, function(cat) {
          breakdown.push(cat);
        });
        trend.categoryBreakdown = breakdown;
        result.push(trend);
      });
      return result.sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
    }
    function computeCardSpends(transactions) {
      var cardMap = {};
      angular.forEach(transactions, function(txn) {
        var cardId = txn.cardId || 'Unknown';
        if (!cardMap[cardId]) {
          cardMap[cardId] = {cardId: cardId, cardName: 'Card ' + cardId, totalSpend: 0, categoryBreakdown: {}};
        }
        cardMap[cardId].totalSpend += txn.amount;
        var cat = txn.category || 'Miscellaneous';
        if (!cardMap[cardId].categoryBreakdown[cat]) {
          cardMap[cardId].categoryBreakdown[cat] = {category: cat, totalSpend: 0, transactionCount: 0};
        }
        cardMap[cardId].categoryBreakdown[cat].totalSpend += txn.amount;
        cardMap[cardId].categoryBreakdown[cat].transactionCount += 1;
      });
      var result = [];
      angular.forEach(cardMap, function(card) {
        var breakdown = [];
        angular.forEach(card.categoryBreakdown, function(cat) {
          breakdown.push(cat);
        });
        card.categoryBreakdown = breakdown;
        result.push(card);
      });
      return result;
    }
  }
})();