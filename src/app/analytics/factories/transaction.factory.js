(function() {
  'use strict';
  angular.module('analyticsModule').factory('TransactionFactory', ['ApiGatewayFactory', function(ApiGatewayFactory) {
    return {
      fetchCategoryData: function() {
        return ApiGatewayFactory.get('/api/analytics/category?period=12months').catch(function() {
          return {
            data: [
              {category: 'Food & Dining', totalAmount: 12000},
              {category: 'Fuel', totalAmount: 8000},
              {category: 'Shopping', totalAmount: 15000},
              {category: 'Travel', totalAmount: 20000},
              {category: 'Entertainment', totalAmount: 5000},
              {category: 'Utilities', totalAmount: 7000},
              {category: 'Healthcare', totalAmount: 6000},
              {category: 'Education', totalAmount: 10000},
              {category: 'Miscellaneous', totalAmount: 4000}
            ]
          };
        });
      },
      fetchMonthlyTrend: function() {
        return ApiGatewayFactory.get('/api/analytics/trend?period=12months').catch(function() {
          return {
            data: [
              {month: '2024-01', totalSpend: 35000},
              {month: '2024-02', totalSpend: 42000},
              {month: '2024-03', totalSpend: 38000},
              {month: '2024-04', totalSpend: 45000},
              {month: '2024-05', totalSpend: 50000},
              {month: '2024-06', totalSpend: 47000},
              {month: '2024-07', totalSpend: 52000},
              {month: '2024-08', totalSpend: 48000},
              {month: '2024-09', totalSpend: 55000},
              {month: '2024-10', totalSpend: 60000},
              {month: '2024-11', totalSpend: 58000},
              {month: '2024-12', totalSpend: 62000}
            ]
          };
        });
      },
      fetchCardSpend: function() {
        return ApiGatewayFactory.get('/api/analytics/card?period=12months').catch(function() {
          return {
            data: [
              {cardId: 'c1', cardName: 'HDFC Visa', totalSpend: 180000},
              {cardId: 'c2', cardName: 'ICICI MasterCard', totalSpend: 240000},
              {cardId: 'c3', cardName: 'Amex', totalSpend: 172000}
            ]
          };
        });
      }
    };
  }]);
})();