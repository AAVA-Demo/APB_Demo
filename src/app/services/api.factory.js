(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('ApiFactory', ['$http', '$q', function($http, $q) {
      const baseUrl = '/api';
      const mockData = {
        cards: [
          {cardId: 'C001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', totalCreditLimit: 50000, outstandingAmount: 15000, status: 'Active'},
          {cardId: 'C002', cardNumber: '**** **** **** 5678', cardType: 'Mastercard', cardHolderName: 'John Doe', totalCreditLimit: 30000, outstandingAmount: 8000, status: 'Active'},
          {cardId: 'C003', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', totalCreditLimit: 70000, outstandingAmount: 25000, status: 'Active'}
        ],
        transactions: [
          {transactionId: 'T001', cardId: 'C001', cardNumber: '**** 1234', amount: 1200, transactionDate: new Date('2024-01-15'), merchant: 'Amazon', category: 'Shopping', description: 'Electronics purchase', status: 'Posted', transactionType: 'Debit'},
          {transactionId: 'T002', cardId: 'C001', cardNumber: '**** 1234', amount: 850, transactionDate: new Date('2024-01-18'), merchant: 'Walmart', category: 'Shopping', description: 'Groceries', status: 'Posted', transactionType: 'Debit'},
          {transactionId: 'T003', cardId: 'C002', cardNumber: '**** 5678', amount: 450, transactionDate: new Date('2024-01-20'), merchant: 'Shell Gas', category: 'Fuel', description: 'Fuel refill', status: 'Posted', transactionType: 'Debit'},
          {transactionId: 'T004', cardId: 'C001', cardNumber: '**** 1234', amount: 2500, transactionDate: new Date('2024-01-22'), merchant: 'Delta Airlines', category: 'Travel', description: 'Flight booking', status: 'Posted', transactionType: 'Debit'},
          {transactionId: 'T005', cardId: 'C003', cardNumber: '**** 9012', amount: 3200, transactionDate: new Date('2024-01-25'), merchant: 'Hilton Hotel', category: 'Travel', description: 'Hotel stay', status: 'Posted', transactionType: 'Debit'},
          {transactionId: 'T006', cardId: 'C002', cardNumber: '**** 5678', amount: 180, transactionDate: new Date('2024-02-01'), merchant: 'Olive Garden', category: 'Food & Dining', description: 'Dinner', status: 'Posted', transactionType: 'Debit'},
          {transactionId: 'T007', cardId: 'C001', cardNumber: '**** 1234', amount: 95, transactionDate: new Date('2024-02-03'), merchant: 'Netflix', category: 'Entertainment', description: 'Subscription', status: 'Posted', transactionType: 'Debit'},
          {transactionId: 'T008', cardId: 'C003', cardNumber: '**** 9012', amount: 420, transactionDate: new Date('2024-02-05'), merchant: 'Electric Company', category: 'Utilities', description: 'Monthly bill', status: 'Posted', transactionType: 'Debit'},
          {transactionId: 'T009', cardId: 'C001', cardNumber: '**** 1234', amount: 650, transactionDate: new Date('2024-02-08'), merchant: 'CVS Pharmacy', category: 'Healthcare', description: 'Medications', status: 'Posted', transactionType: 'Debit'},
          {transactionId: 'T010', cardId: 'C002', cardNumber: '**** 5678', amount: 1500, transactionDate: new Date('2024-02-10'), merchant: 'University', category: 'Education', description: 'Course fee', status: 'Posted', transactionType: 'Debit'},
          {transactionId: 'T011', cardId: 'C003', cardNumber: '**** 9012', amount: 320, transactionDate: new Date('2024-02-12'), merchant: 'Best Buy', category: 'Shopping', description: 'Accessories', status: 'Pending', transactionType: 'Debit'},
          {transactionId: 'T012', cardId: 'C001', cardNumber: '**** 1234', amount: 75, transactionDate: new Date('2024-02-14'), merchant: 'Starbucks', category: 'Food & Dining', description: 'Coffee', status: 'Posted', transactionType: 'Debit'}
        ]
      };
      return {
        get: function(endpoint) {
          const deferred = $q.defer();
          setTimeout(() => {
            if (endpoint === '/api/cards') {
              deferred.resolve({data: mockData.cards});
            } else if (endpoint === '/api/transactions') {
              deferred.resolve({data: mockData.transactions});
            } else if (endpoint.startsWith('/api/transactions/')) {
              const id = endpoint.split('/').pop();
              const transaction = mockData.transactions.find(t => t.transactionId === id);
              deferred.resolve({data: transaction});
            } else if (endpoint === '/api/transactions/monthly') {
              const currentMonth = new Date().getMonth();
              const monthlyTotal = mockData.transactions
                .filter(t => new Date(t.transactionDate).getMonth() === currentMonth)
                .reduce((sum, t) => sum + t.amount, 0);
              deferred.resolve({data: {monthlySpend: monthlyTotal}});
            } else {
              deferred.reject({status: 404, statusText: 'Not Found'});
            }
          }, 300);
          return deferred.promise;
        },
        post: function(endpoint, data) {
          return $http.post(baseUrl + endpoint, data);
        },
        put: function(endpoint, data) {
          return $http.put(baseUrl + endpoint, data);
        },
        delete: function(endpoint) {
          return $http.delete(baseUrl + endpoint);
        }
      };
    }]);
})();