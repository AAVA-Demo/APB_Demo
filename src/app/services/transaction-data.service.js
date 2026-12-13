(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$http', '$q', '$cacheFactory', 'CategorizationFactory', 'AnalyticsEngineFactory', function($http, $q, $cacheFactory, CategorizationFactory, AnalyticsEngineFactory) {
      var self = this;
      var cache = $cacheFactory('transactionCache');
      var mockTransactions = [
        { transactionId: 'T001', cardId: 'C001', amount: 85.50, date: new Date('2024-01-15'), merchant: 'Whole Foods', category: 'Food & Dining' },
        { transactionId: 'T002', cardId: 'C001', amount: 45.00, date: new Date('2024-01-18'), merchant: 'Shell Gas', category: 'Fuel' },
        { transactionId: 'T003', cardId: 'C002', amount: 320.00, date: new Date('2024-01-20'), merchant: 'Amazon', category: 'Shopping' },
        { transactionId: 'T004', cardId: 'C001', amount: 1200.00, date: new Date('2024-01-25'), merchant: 'Delta Airlines', category: 'Travel' },
        { transactionId: 'T005', cardId: 'C003', amount: 65.00, date: new Date('2024-02-02'), merchant: 'Netflix', category: 'Entertainment' },
        { transactionId: 'T006', cardId: 'C002', amount: 120.00, date: new Date('2024-02-05'), merchant: 'Electric Company', category: 'Utilities' },
        { transactionId: 'T007', cardId: 'C001', amount: 250.00, date: new Date('2024-02-10'), merchant: 'Medical Center', category: 'Healthcare' },
        { transactionId: 'T008', cardId: 'C003', amount: 450.00, date: new Date('2024-02-15'), merchant: 'University Bookstore', category: 'Education' },
        { transactionId: 'T009', cardId: 'C002', amount: 95.00, date: new Date('2024-02-20'), merchant: 'Starbucks', category: 'Food & Dining' },
        { transactionId: 'T010', cardId: 'C001', amount: 55.00, date: new Date('2024-03-01'), merchant: 'BP Gas', category: 'Fuel' },
        { transactionId: 'T011', cardId: 'C002', amount: 180.00, date: new Date('2024-03-05'), merchant: 'Target', category: 'Shopping' },
        { transactionId: 'T012', cardId: 'C003', amount: 75.00, date: new Date('2024-03-10'), merchant: 'AMC Theaters', category: 'Entertainment' },
        { transactionId: 'T013', cardId: 'C001', amount: 140.00, date: new Date('2024-03-15'), merchant: 'Water Bill', category: 'Utilities' },
        { transactionId: 'T014', cardId: 'C002', amount: 300.00, date: new Date('2024-03-20'), merchant: 'Dentist', category: 'Healthcare' },
        { transactionId: 'T015', cardId: 'C003', amount: 220.00, date: new Date('2024-03-25'), merchant: 'Online Course', category: 'Education' },
        { transactionId: 'T016', cardId: 'C001', amount: 35.00, date: new Date('2024-03-28'), merchant: 'Misc Store', category: 'Miscellaneous' }
      ];
      self.fetchTransactions = function(cardId, dateRange) {
        var cacheKey = 'trans_' + (cardId || 'all');
        var cached = cache.get(cacheKey);
        if (cached) return $q.resolve(cached);
        return $q(function(resolve) {
          setTimeout(function() {
            var filtered = cardId ? mockTransactions.filter(function(t) { return t.cardId === cardId; }) : mockTransactions;
            var categorized = CategorizationFactory.categorize(filtered);
            var categorySpending = AnalyticsEngineFactory.aggregateByCategory(categorized);
            var monthlyTrend = AnalyticsEngineFactory.aggregateByMonth(categorized);
            var result = { transactions: categorized, categorySpending: categorySpending, monthlyTrend: monthlyTrend };
            cache.put(cacheKey, result);
            resolve(result);
          }, 400);
        });
      };
    }]);
})();