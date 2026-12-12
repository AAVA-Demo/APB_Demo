(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      const API_BASE = '/api';
      const cache = $cacheFactory('transactionCache', { capacity: 10 });
      const CACHE_TTL = 300000;
      this.getTransactions = function(cardId, filterCriteria) {
        let url = API_BASE + '/transactions';
        const params = {};
        if (cardId) params.cardId = cardId;
        if (filterCriteria) {
          if (filterCriteria.startDate) params.startDate = filterCriteria.startDate;
          if (filterCriteria.endDate) params.endDate = filterCriteria.endDate;
          if (filterCriteria.minAmount) params.minAmount = filterCriteria.minAmount;
          if (filterCriteria.maxAmount) params.maxAmount = filterCriteria.maxAmount;
          if (filterCriteria.category) params.category = filterCriteria.category;
        }
        const cacheKey = JSON.stringify(params);
        const cachedData = cache.get(cacheKey);
        if (cachedData && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
          return $q.resolve(cachedData.data);
        }
        return $http.get(url, { params: params })
          .then(response => {
            const data = response.data || this._getMockTransactions();
            cache.put(cacheKey, { data: data, timestamp: Date.now() });
            return data;
          })
          .catch(error => {
            console.error('Error fetching transactions:', error);
            return this._getMockTransactions();
          });
      };
      this.getTransactionById = function(transactionId) {
        return $http.get(API_BASE + '/transactions/' + transactionId)
          .then(response => response.data)
          .catch(error => {
            console.error('Error fetching transaction:', error);
            return $q.reject(error);
          });
      };
      this._getMockTransactions = function() {
        return [
          {
            transactionId: 'TXN001',
            cardId: 'CARD001',
            amount: 125.50,
            currency: 'USD',
            merchantName: 'Starbucks',
            category: 'Food & Dining',
            transactionDate: '2024-01-15T10:30:00Z',
            description: 'Coffee and breakfast',
            status: 'Completed'
          },
          {
            transactionId: 'TXN002',
            cardId: 'CARD001',
            amount: 65.00,
            currency: 'USD',
            merchantName: 'Shell Gas Station',
            category: 'Fuel',
            transactionDate: '2024-01-14T08:15:00Z',
            description: 'Fuel purchase',
            status: 'Completed'
          },
          {
            transactionId: 'TXN003',
            cardId: 'CARD002',
            amount: 450.00,
            currency: 'USD',
            merchantName: 'Amazon',
            category: 'Shopping',
            transactionDate: '2024-01-13T14:20:00Z',
            description: 'Electronics',
            status: 'Completed'
          },
          {
            transactionId: 'TXN004',
            cardId: 'CARD001',
            amount: 1200.00,
            currency: 'USD',
            merchantName: 'Delta Airlines',
            category: 'Travel',
            transactionDate: '2024-01-12T06:45:00Z',
            description: 'Flight booking',
            status: 'Completed'
          },
          {
            transactionId: 'TXN005',
            cardId: 'CARD002',
            amount: 85.00,
            currency: 'USD',
            merchantName: 'AMC Theatres',
            category: 'Entertainment',
            transactionDate: '2024-01-11T19:30:00Z',
            description: 'Movie tickets',
            status: 'Completed'
          }
        ];
      };
    }]);
})();