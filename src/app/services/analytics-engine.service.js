(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsEngineService', ['$q', 'TransactionDataService', 'SpendingModel', function($q, TransactionDataService, SpendingModel) {
      var self = this;
      var CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      self.getSpendingAnalytics = function() {
        var deferred = $q.defer();
        TransactionDataService.getCategorizedTransactions().then(function(transactions) {
          var analytics = new SpendingModel.SpendingAnalytics();
          var categoryMap = {};
          var monthMap = {};
          angular.forEach(CATEGORIES, function(cat) {
            categoryMap[cat] = {
              category: cat,
              amount: 0,
              percentage: 0,
              transactionCount: 0
            };
          });
          angular.forEach(transactions, function(txn) {
            var cat = txn.category || 'Miscellaneous';
            if (categoryMap[cat]) {
              categoryMap[cat].amount += txn.amount;
              categoryMap[cat].transactionCount++;
              analytics.totalSpend += txn.amount;
            }
            var month = new Date(txn.date).toISOString().substring(0, 7);
            if (!monthMap[month]) {
              monthMap[month] = {
                month: month,
                totalAmount: 0,
                categoryBreakdown: {}
              };
              angular.forEach(CATEGORIES, function(c) {
                monthMap[month].categoryBreakdown[c] = 0;
              });
            }
            monthMap[month].totalAmount += txn.amount;
            if (monthMap[month].categoryBreakdown[cat] !== undefined) {
              monthMap[month].categoryBreakdown[cat] += txn.amount;
            }
          });
          angular.forEach(categoryMap, function(catData) {
            if (analytics.totalSpend > 0) {
              catData.percentage = ((catData.amount / analytics.totalSpend) * 100).toFixed(2);
            }
            var catSpend = new SpendingModel.CategorySpend();
            angular.extend(catSpend, catData);
            analytics.categorySpending.push(catSpend);
          });
          angular.forEach(monthMap, function(monthData) {
            var monthSpend = new SpendingModel.MonthlySpend();
            monthSpend.month = monthData.month;
            monthSpend.totalAmount = monthData.totalAmount;
            monthSpend.categoryBreakdown = [];
            angular.forEach(monthData.categoryBreakdown, function(amount, cat) {
              var catSpend = new SpendingModel.CategorySpend();
              catSpend.category = cat;
              catSpend.amount = amount;
              monthSpend.categoryBreakdown.push(catSpend);
            });
            analytics.monthlyTrends.push(monthSpend);
          });
          analytics.monthlyTrends.sort(function(a, b) {
            return a.month.localeCompare(b.month);
          });
          deferred.resolve(analytics);
        }).catch(function(error) {
          toastr.error('Failed to load analytics data');
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();