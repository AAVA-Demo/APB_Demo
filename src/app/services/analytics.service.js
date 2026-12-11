(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      
      this.getSpendingData = function() {
        return $q.all({
          monthly: ApiFactory.get('/api/analytics/monthly'),
          cardwise: ApiFactory.get('/api/analytics/cardwise'),
          categorywise: ApiFactory.get('/api/analytics/categorywise')
        })
        .then(results => {
          return {
            monthlyTrends: results.monthly || [],
            cardWiseSpend: results.cardwise || [],
            categoryWiseSpend: results.categorywise || []
          };
        })
        .catch(error => {
          console.error('Failed to fetch analytics data:', error);
          return $q.reject(error);
        });
      };
      
      this.getMockData = function() {
        const mockData = {
          monthlyTrends: [
            { month: 'Jan 2024', totalSpend: 12500 },
            { month: 'Feb 2024', totalSpend: 10800 },
            { month: 'Mar 2024', totalSpend: 15200 },
            { month: 'Apr 2024', totalSpend: 13900 },
            { month: 'May 2024', totalSpend: 11500 },
            { month: 'Jun 2024', totalSpend: 14300 }
          ],
          cardWiseSpend: [
            { cardId: 'CC001', cardName: 'Visa *1234', spendAmount: 8500 },
            { cardId: 'CC002', cardName: 'Mastercard *5678', spendAmount: 4200 }
          ],
          categoryWiseSpend: [
            { category: 'Food & Dining', amount: 2500 },
            { category: 'Fuel', amount: 800 },
            { category: 'Shopping', amount: 3200 },
            { category: 'Travel', amount: 2100 },
            { category: 'Entertainment', amount: 950 },
            { category: 'Utilities', amount: 1200 },
            { category: 'Healthcare', amount: 650 },
            { category: 'Education', amount: 1100 },
            { category: 'Miscellaneous', amount: 200 }
          ]
        };
        return $q.resolve(mockData);
      };
    }]);
})();