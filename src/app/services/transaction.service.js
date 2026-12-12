angular.module('creditCardApp')
  .service('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
    this.getTransactions = function(cardId, page, pageSize) {
      const params = {page: page || 1, pageSize: pageSize || 50};
      if (cardId) params.cardId = cardId;
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions, {params: params})
        .then(response => response.data)
        .catch(error => {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
    };
    this.getMockTransactions = function(cardId, page, pageSize) {
      const allTransactions = [
        {transactionId: 'T001', cardId: 'C001', merchantName: 'Restaurant ABC', category: 'Food & Dining', amount: 1200, currency: 'INR', transactionDate: new Date('2024-01-15'), status: 'Completed'},
        {transactionId: 'T002', cardId: 'C001', merchantName: 'Petrol Pump XYZ', category: 'Fuel', amount: 3000, currency: 'INR', transactionDate: new Date('2024-01-16'), status: 'Completed'},
        {transactionId: 'T003', cardId: 'C002', merchantName: 'Shopping Mall', category: 'Shopping', amount: 5000, currency: 'INR', transactionDate: new Date('2024-01-17'), status: 'Completed'},
        {transactionId: 'T004', cardId: 'C002', merchantName: 'Flight Booking', category: 'Travel', amount: 15000, currency: 'INR', transactionDate: new Date('2024-01-18'), status: 'Completed'},
        {transactionId: 'T005', cardId: 'C003', merchantName: 'Movie Theater', category: 'Entertainment', amount: 800, currency: 'INR', transactionDate: new Date('2024-01-19'), status: 'Completed'},
        {transactionId: 'T006', cardId: 'C003', merchantName: 'Electricity Bill', category: 'Utilities', amount: 2500, currency: 'INR', transactionDate: new Date('2024-01-20'), status: 'Completed'},
        {transactionId: 'T007', cardId: 'C001', merchantName: 'Hospital', category: 'Healthcare', amount: 4000, currency: 'INR', transactionDate: new Date('2024-01-21'), status: 'Completed'},
        {transactionId: 'T008', cardId: 'C002', merchantName: 'Online Course', category: 'Education', amount: 3500, currency: 'INR', transactionDate: new Date('2024-01-22'), status: 'Completed'},
        {transactionId: 'T009', cardId: 'C003', merchantName: 'Misc Store', category: 'Miscellaneous', amount: 1500, currency: 'INR', transactionDate: new Date('2024-01-23'), status: 'Completed'},
        {transactionId: 'T010', cardId: 'C001', merchantName: 'Cafe', category: 'Food & Dining', amount: 600, currency: 'INR', transactionDate: new Date('2024-01-24'), status: 'Completed'}
      ];
      let filtered = cardId ? allTransactions.filter(t => t.cardId === cardId) : allTransactions;
      const start = ((page || 1) - 1) * (pageSize || 50);
      const end = start + (pageSize || 50);
      return $q.resolve({transactions: filtered.slice(start, end), totalRecords: filtered.length});
    };
  }]);