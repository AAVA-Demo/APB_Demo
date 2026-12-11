(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      
      this.getTransactions = function(page, size, cardId) {
        const params = { page: page || 1, size: size || 20 };
        if (cardId) params.cardId = cardId;
        
        return ApiFactory.get('/api/transactions', params)
          .then(response => {
            return {
              transactions: response.transactions || [],
              pagination: response.meta || {
                currentPage: page,
                pageSize: size,
                totalRecords: 0,
                totalPages: 0
              }
            };
          })
          .catch(error => {
            console.error('Failed to fetch transactions:', error);
            return $q.reject(error);
          });
      };
      
      this.getTransactionDetail = function(transactionId) {
        return ApiFactory.get('/api/transactions/' + transactionId)
          .catch(error => {
            console.error('Failed to fetch transaction detail:', error);
            return $q.reject(error);
          });
      };
      
      this.getMockTransactions = function(page, size) {
        const mockTransactions = [
          {
            transactionId: 'TXN001',
            cardId: 'CC001',
            merchantName: 'Amazon',
            category: 'Shopping',
            amount: 1250.50,
            currency: 'USD',
            transactionDate: '2024-01-15T10:30:00Z',
            status: 'Completed',
            description: 'Online purchase'
          },
          {
            transactionId: 'TXN002',
            cardId: 'CC001',
            merchantName: 'Shell Gas Station',
            category: 'Fuel',
            amount: 65.00,
            currency: 'USD',
            transactionDate: '2024-01-14T08:15:00Z',
            status: 'Completed',
            description: 'Fuel purchase'
          },
          {
            transactionId: 'TXN003',
            cardId: 'CC002',
            merchantName: 'Olive Garden',
            category: 'Food & Dining',
            amount: 85.75,
            currency: 'USD',
            transactionDate: '2024-01-13T19:45:00Z',
            status: 'Completed',
            description: 'Dinner'
          },
          {
            transactionId: 'TXN004',
            cardId: 'CC001',
            merchantName: 'Netflix',
            category: 'Entertainment',
            amount: 15.99,
            currency: 'USD',
            transactionDate: '2024-01-12T00:01:00Z',
            status: 'Completed',
            description: 'Monthly subscription'
          },
          {
            transactionId: 'TXN005',
            cardId: 'CC002',
            merchantName: 'Delta Airlines',
            category: 'Travel',
            amount: 450.00,
            currency: 'USD',
            transactionDate: '2024-01-10T14:20:00Z',
            status: 'Completed',
            description: 'Flight booking'
          }
        ];
        
        return $q.resolve({
          transactions: mockTransactions,
          pagination: {
            currentPage: page || 1,
            pageSize: size || 20,
            totalRecords: mockTransactions.length,
            totalPages: 1
          }
        });
      };
      
      this.getMockTransactionDetail = function(transactionId) {
        const mockDetail = {
          transactionId: transactionId,
          cardId: 'CC001',
          cardNumber: '**** **** **** 1234',
          merchantName: 'Amazon',
          category: 'Shopping',
          amount: 1250.50,
          currency: 'USD',
          transactionDate: '2024-01-15T10:30:00Z',
          status: 'Completed',
          description: 'Online purchase - Electronics',
          merchantAddress: '123 Main St, Seattle, WA',
          authorizationCode: 'AUTH123456'
        };
        return $q.resolve(mockDetail);
      };
    }]);
})();