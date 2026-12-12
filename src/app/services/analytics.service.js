(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/analytics';
      this.getCategorySpending = function(dateRange) {
        const params = dateRange ? { startDate: dateRange.start, endDate: dateRange.end } : {};
        return $http.get(API_BASE + '/category', { params: params })
          .then(response => response.data || this._getMockCategoryData())
          .catch(error => {
            console.error('Error fetching category spending:', error);
            return this._getMockCategoryData();
          });
      };
      this.getMonthlyTrends = function(dateRange) {
        const params = dateRange ? { startDate: dateRange.start, endDate: dateRange.end } : {};
        return $http.get(API_BASE + '/trends', { params: params })
          .then(response => response.data || this._getMockTrendData())
          .catch(error => {
            console.error('Error fetching monthly trends:', error);
            return this._getMockTrendData();
          });
      };
      this.getCardWiseSpending = function(dateRange) {
        const params = dateRange ? { startDate: dateRange.start, endDate: dateRange.end } : {};
        return $http.get(API_BASE + '/cards', { params: params })
          .then(response => response.data || this._getMockCardWiseData())
          .catch(error => {
            console.error('Error fetching card-wise spending:', error);
            return this._getMockCardWiseData();
          });
      };
      this._getMockCategoryData = function() {
        return [
          { category: 'Food & Dining', amount: 2450.50, percentage: 19.7, transactionCount: 45 },
          { category: 'Fuel', amount: 1850.00, percentage: 14.9, transactionCount: 28 },
          { category: 'Shopping', amount: 3200.75, percentage: 25.7, transactionCount: 32 },
          { category: 'Travel', amount: 2100.00, percentage: 16.9, transactionCount: 8 },
          { category: 'Entertainment', amount: 950.00, percentage: 7.6, transactionCount: 15 },
          { category: 'Utilities', amount: 850.50, percentage: 6.8, transactionCount: 12 },
          { category: 'Healthcare', amount: 600.00, percentage: 4.8, transactionCount: 6 },
          { category: 'Education', amount: 300.00, percentage: 2.4, transactionCount: 3 },
          { category: 'Miscellaneous', amount: 148.00, percentage: 1.2, transactionCount: 7 }
        ];
      };
      this._getMockTrendData = function() {
        return [
          {
            month: '2023-07',
            totalSpend: 9850.25,
            categoryBreakdown: [
              { category: 'Food & Dining', amount: 1950.00 },
              { category: 'Shopping', amount: 2800.00 },
              { category: 'Travel', amount: 2500.00 },
              { category: 'Fuel', amount: 1600.25 },
              { category: 'Entertainment', amount: 1000.00 }
            ]
          },
          {
            month: '2023-08',
            totalSpend: 11200.50,
            categoryBreakdown: [
              { category: 'Food & Dining', amount: 2100.00 },
              { category: 'Shopping', amount: 3200.00 },
              { category: 'Travel', amount: 2800.00 },
              { category: 'Fuel', amount: 1800.50 },
              { category: 'Entertainment', amount: 1300.00 }
            ]
          },
          {
            month: '2023-09',
            totalSpend: 10500.75,
            categoryBreakdown: [
              { category: 'Food & Dining', amount: 2000.00 },
              { category: 'Shopping', amount: 2900.00 },
              { category: 'Travel', amount: 2200.00 },
              { category: 'Fuel', amount: 1700.75 },
              { category: 'Entertainment', amount: 1700.00 }
            ]
          },
          {
            month: '2023-10',
            totalSpend: 12450.00,
            categoryBreakdown: [
              { category: 'Food & Dining', amount: 2300.00 },
              { category: 'Shopping', amount: 3500.00 },
              { category: 'Travel', amount: 3000.00 },
              { category: 'Fuel', amount: 1950.00 },
              { category: 'Entertainment', amount: 1700.00 }
            ]
          },
          {
            month: '2023-11',
            totalSpend: 13100.25,
            categoryBreakdown: [
              { category: 'Food & Dining', amount: 2500.00 },
              { category: 'Shopping', amount: 3800.00 },
              { category: 'Travel', amount: 2900.00 },
              { category: 'Fuel', amount: 2000.25 },
              { category: 'Entertainment', amount: 1900.00 }
            ]
          },
          {
            month: '2023-12',
            totalSpend: 14500.50,
            categoryBreakdown: [
              { category: 'Food & Dining', amount: 2800.00 },
              { category: 'Shopping', amount: 4200.00 },
              { category: 'Travel', amount: 3200.00 },
              { category: 'Fuel', amount: 2100.50 },
              { category: 'Entertainment', amount: 2200.00 }
            ]
          }
        ];
      };
      this._getMockCardWiseData = function() {
        return [
          {
            cardId: 'CARD001',
            cardName: 'Chase Sapphire',
            totalSpend: 7850.50,
            categoryBreakdown: [
              { category: 'Food & Dining', amount: 1500.00 },
              { category: 'Travel', amount: 2800.00 },
              { category: 'Shopping', amount: 2000.00 },
              { category: 'Fuel', amount: 1050.50 },
              { category: 'Entertainment', amount: 500.00 }
            ]
          },
          {
            cardId: 'CARD002',
            cardName: 'Amex Gold',
            totalSpend: 4600.25,
            categoryBreakdown: [
              { category: 'Food & Dining', amount: 950.50 },
              { category: 'Shopping', amount: 1200.75 },
              { category: 'Utilities', amount: 850.00 },
              { category: 'Fuel', amount: 800.00 },
              { category: 'Entertainment', amount: 799.00 }
            ]
          }
        ];
      };
    }]);
})();