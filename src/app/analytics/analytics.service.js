angular.module('analytics')
  .service('AnalyticsService', ['TransactionDataFactory', '$q', function(TransactionDataFactory, $q) {
    this.getSpendingAnalytics = function(userId, filters) {
      return TransactionDataFactory.fetchTransactions(userId, filters).then(function(transactions) {
        var analytics = {
          categorySpend: {},
          monthlyTrend: [],
          cardWiseSpend: {},
          transactions: transactions
        };
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        categories.forEach(function(cat) {
          analytics.categorySpend[cat] = 0;
        });
        transactions.forEach(function(txn) {
          if (analytics.categorySpend.hasOwnProperty(txn.category)) {
            analytics.categorySpend[txn.category] += txn.amount;
          }
          if (!analytics.cardWiseSpend[txn.cardId]) {
            analytics.cardWiseSpend[txn.cardId] = 0;
          }
          analytics.cardWiseSpend[txn.cardId] += txn.amount;
        });
        return TransactionDataFactory.fetchMonthlyTrend(userId).then(function(trend) {
          analytics.monthlyTrend = trend;
          return analytics;
        });
      });
    };
  }]);