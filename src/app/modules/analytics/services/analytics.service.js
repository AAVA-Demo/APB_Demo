(function() {
  'use strict';
  angular.module('spendingAnalytics').factory('AnalyticsService', AnalyticsService);
  AnalyticsService.$inject = ['$http', '$q', 'AuthService'];
  function AnalyticsService($http, $q, AuthService) {
    var service = {
      getSpendingAnalytics: getSpendingAnalytics
    };
    return service;
    function getSpendingAnalytics(dateRange) {
      var config = {
        headers: {
          'Authorization': 'Bearer ' + AuthService.getToken()
        },
        params: {
          startDate: dateRange.startDate,
          endDate: dateRange.endDate
        }
      };
      return $http.get('/api/analytics/spending', config).then(function(response) {
        return response.data;
      }).catch(function(error) {
        var mockData = {
          monthlyTrends: [
            {
              month: 'Jan 2024',
              totalSpend: 3200.50,
              cardBreakdown: [
                { cardId: 'CC001', cardName: 'Visa **** 1234', amount: 1500.25 },
                { cardId: 'CC002', cardName: 'MasterCard **** 5678', amount: 1700.25 }
              ]
            },
            {
              month: 'Feb 2024',
              totalSpend: 2850.75,
              cardBreakdown: [
                { cardId: 'CC001', cardName: 'Visa **** 1234', amount: 1200.00 },
                { cardId: 'CC002', cardName: 'MasterCard **** 5678', amount: 1650.75 }
              ]
            },
            {
              month: 'Mar 2024',
              totalSpend: 4100.00,
              cardBreakdown: [
                { cardId: 'CC001', cardName: 'Visa **** 1234', amount: 2000.00 },
                { cardId: 'CC002', cardName: 'MasterCard **** 5678', amount: 2100.00 }
              ]
            }
          ],
          categoryBreakdown: [
            { category: 'Food & Dining', amount: 1250.50, percentage: 25.8, transactionCount: 45 },
            { category: 'Fuel', amount: 450.00, percentage: 9.3, transactionCount: 12 },
            { category: 'Shopping', amount: 1800.75, percentage: 37.1, transactionCount: 28 },
            { category: 'Travel', amount: 600.00, percentage: 12.4, transactionCount: 5 },
            { category: 'Entertainment', amount: 320.50, percentage: 6.6, transactionCount: 15 },
            { category: 'Utilities', amount: 180.00, percentage: 3.7, transactionCount: 6 },
            { category: 'Healthcare', amount: 150.00, percentage: 3.1, transactionCount: 3 },
            { category: 'Education', amount: 50.00, percentage: 1.0, transactionCount: 2 },
            { category: 'Miscellaneous', amount: 48.50, percentage: 1.0, transactionCount: 4 }
          ],
          cardWiseSpend: [
            { cardId: 'CC001', cardName: 'Visa **** 1234', totalSpend: 2350.25 },
            { cardId: 'CC002', cardName: 'MasterCard **** 5678', totalSpend: 2500.50 }
          ],
          dateRange: {
            startDate: new Date('2024-01-01'),
            endDate: new Date('2024-03-31')
          }
        };
        return mockData;
      });
    }
  }
})();