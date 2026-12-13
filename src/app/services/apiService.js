(function() {
  'use strict';
  angular.module('creditCardApp')
  .service('apiService', ['$http', '$q', function($http, $q) {
    const BASE_URL = 'https://api.example.com';
    const mockData = {
      cards: [
        { cardId: 'card-1', cardName: 'Platinum Rewards', cardNumber: '4532********1234', cardLast4: '1234', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, currentBalance: 15000, dueDate: new Date('2024-02-15'), status: 'Active' },
        { cardId: 'card-2', cardName: 'Gold Cashback', cardNumber: '5425********5678', cardLast4: '5678', cardType: 'MasterCard', creditLimit: 30000, availableCredit: 22000, outstandingAmount: 8000, currentBalance: 8000, dueDate: new Date('2024-02-20'), status: 'Active' },
        { cardId: 'card-3', cardName: 'Travel Elite', cardNumber: '3782********9012', cardLast4: '9012', cardType: 'Amex', creditLimit: 75000, availableCredit: 60000, outstandingAmount: 15000, currentBalance: 15000, dueDate: new Date('2024-02-18'), status: 'Active' }
      ],
      transactions: [
        { transactionId: 'txn-1', cardId: 'card-1', cardName: 'Platinum Rewards', cardLast4: '1234', amount: 2500, currency: 'INR', category: 'Food & Dining', merchant: 'Restaurant ABC', description: 'Dinner', date: new Date('2024-01-15'), status: 'Posted' },
        { transactionId: 'txn-2', cardId: 'card-1', cardName: 'Platinum Rewards', cardLast4: '1234', amount: 5000, currency: 'INR', category: 'Fuel', merchant: 'Petrol Pump XYZ', description: 'Fuel', date: new Date('2024-01-14'), status: 'Posted' },
        { transactionId: 'txn-3', cardId: 'card-2', cardName: 'Gold Cashback', cardLast4: '5678', amount: 15000, currency: 'INR', category: 'Shopping', merchant: 'Mall Store', description: 'Electronics', date: new Date('2024-01-13'), status: 'Posted' },
        { transactionId: 'txn-4', cardId: 'card-2', cardName: 'Gold Cashback', cardLast4: '5678', amount: 3000, currency: 'INR', category: 'Entertainment', merchant: 'Cinema Hall', description: 'Movie tickets', date: new Date('2024-01-12'), status: 'Posted' },
        { transactionId: 'txn-5', cardId: 'card-3', cardName: 'Travel Elite', cardLast4: '9012', amount: 25000, currency: 'INR', category: 'Travel', merchant: 'Airline', description: 'Flight booking', date: new Date('2024-01-10'), status: 'Posted' },
        { transactionId: 'txn-6', cardId: 'card-3', cardName: 'Travel Elite', cardLast4: '9012', amount: 8000, currency: 'INR', category: 'Utilities', merchant: 'Electric Company', description: 'Electricity bill', date: new Date('2024-01-08'), status: 'Posted' },
        { transactionId: 'txn-7', cardId: 'card-1', cardName: 'Platinum Rewards', cardLast4: '1234', amount: 4500, currency: 'INR', category: 'Healthcare', merchant: 'Hospital', description: 'Medical checkup', date: new Date('2024-01-05'), status: 'Posted' },
        { transactionId: 'txn-8', cardId: 'card-2', cardName: 'Gold Cashback', cardLast4: '5678', amount: 12000, currency: 'INR', category: 'Education', merchant: 'Online Course', description: 'Course fee', date: new Date('2024-01-03'), status: 'Posted' },
        { transactionId: 'txn-9', cardId: 'card-1', cardName: 'Platinum Rewards', cardLast4: '1234', amount: 1500, currency: 'INR', category: 'Miscellaneous', merchant: 'General Store', description: 'Groceries', date: new Date('2023-12-28'), status: 'Posted' },
        { transactionId: 'txn-10', cardId: 'card-3', cardName: 'Travel Elite', cardLast4: '9012', amount: 6000, currency: 'INR', category: 'Food & Dining', merchant: 'Cafe', description: 'Coffee & snacks', date: new Date('2023-12-25'), status: 'Posted' }
      ]
    };
    this.get = function(endpoint, params) {
      if (endpoint.includes('/cards')) {
        return $q.resolve({ data: mockData.cards });
      }
      if (endpoint.includes('/transactions')) {
        const page = params?.page || 1;
        const size = params?.size || 50;
        const start = (page - 1) * size;
        const end = start + size;
        const filtered = mockData.transactions.slice(start, end);
        return $q.resolve({
          data: {
            transactions: filtered,
            totalCount: mockData.transactions.length,
            pageNumber: page,
            pageSize: size,
            hasMore: end < mockData.transactions.length
          }
        });
      }
      if (endpoint.includes('/kpi')) {
        return $q.resolve({ data: { monthlySpend: 38000, lastUpdated: new Date() } });
      }
      return $http.get(BASE_URL + endpoint, { params: params });
    };
    this.post = function(endpoint, data) {
      return $http.post(BASE_URL + endpoint, data);
    };
  }]);
})();