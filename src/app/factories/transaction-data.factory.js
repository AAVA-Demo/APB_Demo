(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
    const factory = {};
    factory.fetchTransactions = function(filters) {
      const deferred = $q.defer();
      $http.get('/api/transactions', { params: filters }).then(function(response) {
        deferred.resolve(response.data);
      }, function(error) {
        const mockTransactions = [
          {
            transactionId: 'tx-001',
            cardId: 'card-001',
            amount: 1200,
            category: 'Food & Dining',
            merchant: 'Restaurant ABC',
            transactionDate: new Date('2024-01-15'),
            description: 'Dinner'
          },
          {
            transactionId: 'tx-002',
            cardId: 'card-001',
            amount: 3500,
            category: 'Fuel',
            merchant: 'Gas Station XYZ',
            transactionDate: new Date('2024-01-18'),
            description: 'Fuel'
          },
          {
            transactionId: 'tx-003',
            cardId: 'card-002',
            amount: 8000,
            category: 'Shopping',
            merchant: 'Mall Store',
            transactionDate: new Date('2024-01-20'),
            description: 'Clothing'
          },
          {
            transactionId: 'tx-004',
            cardId: 'card-002',
            amount: 15000,
            category: 'Travel',
            merchant: 'Airline',
            transactionDate: new Date('2024-01-22'),
            description: 'Flight Ticket'
          },
          {
            transactionId: 'tx-005',
            cardId: 'card-003',
            amount: 2500,
            category: 'Entertainment',
            merchant: 'Cinema',
            transactionDate: new Date('2024-01-25'),
            description: 'Movie Tickets'
          },
          {
            transactionId: 'tx-006',
            cardId: 'card-003',
            amount: 4500,
            category: 'Utilities',
            merchant: 'Electric Company',
            transactionDate: new Date('2024-01-28'),
            description: 'Electricity Bill'
          },
          {
            transactionId: 'tx-007',
            cardId: 'card-001',
            amount: 6000,
            category: 'Healthcare',
            merchant: 'Hospital',
            transactionDate: new Date('2024-02-01'),
            description: 'Medical Checkup'
          },
          {
            transactionId: 'tx-008',
            cardId: 'card-002',
            amount: 12000,
            category: 'Education',
            merchant: 'University',
            transactionDate: new Date('2024-02-05'),
            description: 'Course Fee'
          },
          {
            transactionId: 'tx-009',
            cardId: 'card-003',
            amount: 1800,
            category: 'Miscellaneous',
            merchant: 'Online Store',
            transactionDate: new Date('2024-02-10'),
            description: 'Misc Purchase'
          }
        ];
        deferred.resolve(mockTransactions);
      });
      return deferred.promise;
    };
    return factory;
  }]);
})();