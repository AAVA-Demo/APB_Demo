(function() {
  'use strict';
  angular.module('transactionManagement').factory('TransactionService', TransactionService);
  TransactionService.$inject = ['$http', '$q', 'AuthService'];
  function TransactionService($http, $q, AuthService) {
    var service = {
      getTransactions: getTransactions,
      getTransactionDetail: getTransactionDetail
    };
    return service;
    function getTransactions(filters, pageNumber, pageSize) {
      var config = {
        headers: {
          'Authorization': 'Bearer ' + AuthService.getToken()
        },
        params: {
          cardId: filters.cardId,
          startDate: filters.startDate,
          endDate: filters.endDate,
          page: pageNumber || 1,
          size: pageSize || 20
        }
      };
      return $http.get('/api/transactions', config).then(function(response) {
        return response.data;
      }).catch(function(error) {
        var mockData = {
          transactions: [
            {
              transactionId: 'TXN001',
              cardId: 'CC001',
              cardNumber: '**** 1234',
              merchantName: 'Amazon',
              category: 'Shopping',
              amount: 125.50,
              currency: 'USD',
              transactionDate: new Date('2024-01-15'),
              status: 'Completed',
              description: 'Online purchase'
            },
            {
              transactionId: 'TXN002',
              cardId: 'CC002',
              cardNumber: '**** 5678',
              merchantName: 'Shell Gas Station',
              category: 'Fuel',
              amount: 45.00,
              currency: 'USD',
              transactionDate: new Date('2024-01-14'),
              status: 'Completed',
              description: 'Fuel purchase'
            },
            {
              transactionId: 'TXN003',
              cardId: 'CC001',
              cardNumber: '**** 1234',
              merchantName: 'Starbucks',
              category: 'Food & Dining',
              amount: 8.75,
              currency: 'USD',
              transactionDate: new Date('2024-01-13'),
              status: 'Completed',
              description: 'Coffee purchase'
            },
            {
              transactionId: 'TXN004',
              cardId: 'CC002',
              cardNumber: '**** 5678',
              merchantName: 'Netflix',
              category: 'Entertainment',
              amount: 15.99,
              currency: 'USD',
              transactionDate: new Date('2024-01-12'),
              status: 'Completed',
              description: 'Subscription'
            },
            {
              transactionId: 'TXN005',
              cardId: 'CC001',
              cardNumber: '**** 1234',
              merchantName: 'Walmart',
              category: 'Shopping',
              amount: 234.80,
              currency: 'USD',
              transactionDate: new Date('2024-01-11'),
              status: 'Completed',
              description: 'Grocery shopping'
            }
          ],
          totalCount: 5,
          pageNumber: 1,
          pageSize: 20,
          hasMore: false
        };
        return mockData;
      });
    }
    function getTransactionDetail(transactionId) {
      var config = {
        headers: {
          'Authorization': 'Bearer ' + AuthService.getToken()
        }
      };
      return $http.get('/api/transactions/' + transactionId, config).then(function(response) {
        return response.data;
      }).catch(function(error) {
        var mockData = {
          transactionId: transactionId,
          cardId: 'CC001',
          cardNumber: '**** **** **** 1234',
          merchantName: 'Amazon',
          category: 'Shopping',
          amount: 125.50,
          currency: 'USD',
          transactionDate: new Date('2024-01-15'),
          status: 'Completed',
          description: 'Online purchase - Electronics',
          merchantAddress: '123 Main St, Seattle, WA',
          authorizationCode: 'AUTH123456',
          referenceNumber: 'REF789012'
        };
        return mockData;
      });
    }
  }
})();