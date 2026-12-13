(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('ApiService', ['$http', '$q', function($http, $q) {
      var baseUrl = 'https://api.creditcard.demo';
      var mockMode = true;
      var mockData = {
        cardSummaries: [
          {cardId: 'C001', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, currentMonthSpend: 8500, cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', status: 'Active', expiryDate: '12/25', issuer: 'HDFC Bank'},
          {cardId: 'C002', creditLimit: 100000, availableCredit: 70000, outstandingBalance: 30000, currentMonthSpend: 12000, cardNumber: '**** **** **** 5678', cardType: 'Mastercard', cardHolderName: 'John Doe', status: 'Active', expiryDate: '06/26', issuer: 'ICICI Bank'},
          {cardId: 'C003', creditLimit: 75000, availableCredit: 60000, outstandingBalance: 15000, currentMonthSpend: 5500, cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', status: 'Active', expiryDate: '09/24', issuer: 'American Express'},
          {cardId: 'C004', creditLimit: 30000, availableCredit: 25000, outstandingBalance: 5000, currentMonthSpend: 2000, cardNumber: '**** **** **** 3456', cardType: 'Visa', cardHolderName: 'John Doe', status: 'Active', expiryDate: '03/27', issuer: 'SBI'},
          {cardId: 'C005', creditLimit: 60000, availableCredit: 45000, outstandingBalance: 15000, currentMonthSpend: 7000, cardNumber: '**** **** **** 7890', cardType: 'Mastercard', cardHolderName: 'John Doe', status: 'Blocked', expiryDate: '11/25', issuer: 'Axis Bank'}
        ],
        transactions: [
          {transactionId: 'T001', cardId: 'C001', amount: 1200, category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: '2024-01-15T12:30:00Z', description: 'Lunch'},
          {transactionId: 'T002', cardId: 'C001', amount: 3500, category: 'Shopping', merchant: 'Mall XYZ', transactionDate: '2024-01-20T15:45:00Z', description: 'Clothing'},
          {transactionId: 'T003', cardId: 'C002', amount: 5000, category: 'Travel', merchant: 'Airlines Inc', transactionDate: '2024-01-25T08:00:00Z', description: 'Flight booking'},
          {transactionId: 'T004', cardId: 'C001', amount: 800, category: 'Fuel', merchant: 'Gas Station', transactionDate: '2024-02-05T09:15:00Z', description: 'Fuel'},
          {transactionId: 'T005', cardId: 'C003', amount: 2500, category: 'Entertainment', merchant: 'Cinema Hall', transactionDate: '2024-02-10T18:30:00Z', description: 'Movie tickets'},
          {transactionId: 'T006', cardId: 'C002', amount: 1500, category: 'Utilities', merchant: 'Electric Company', transactionDate: '2024-02-15T10:00:00Z', description: 'Electricity bill'},
          {transactionId: 'T007', cardId: 'C004', amount: 600, category: 'Healthcare', merchant: 'Pharmacy', transactionDate: '2024-03-01T14:20:00Z', description: 'Medicines'},
          {transactionId: 'T008', cardId: 'C001', amount: 4000, category: 'Education', merchant: 'Online Course', transactionDate: '2024-03-05T11:00:00Z', description: 'Course fee'},
          {transactionId: 'T009', cardId: 'C005', amount: 900, category: 'Miscellaneous', merchant: 'General Store', transactionDate: '2024-03-10T16:45:00Z', description: 'Groceries'},
          {transactionId: 'T010', cardId: 'C002', amount: 2200, category: 'Food & Dining', merchant: 'Restaurant DEF', transactionDate: '2024-03-15T19:30:00Z', description: 'Dinner'},
          {transactionId: 'T011', cardId: 'C003', amount: 1800, category: 'Shopping', merchant: 'Electronics Store', transactionDate: '2024-04-01T13:00:00Z', description: 'Gadget'},
          {transactionId: 'T012', cardId: 'C001', amount: 3000, category: 'Travel', merchant: 'Hotel Booking', transactionDate: '2024-04-10T10:30:00Z', description: 'Hotel stay'},
          {transactionId: 'T013', cardId: 'C004', amount: 700, category: 'Fuel', merchant: 'Gas Station', transactionDate: '2024-04-15T08:45:00Z', description: 'Fuel'},
          {transactionId: 'T014', cardId: 'C002', amount: 1200, category: 'Entertainment', merchant: 'Concert Hall', transactionDate: '2024-05-01T20:00:00Z', description: 'Concert tickets'},
          {transactionId: 'T015', cardId: 'C005', amount: 2000, category: 'Utilities', merchant: 'Water Supply', transactionDate: '2024-05-10T09:00:00Z', description: 'Water bill'},
          {transactionId: 'T016', cardId: 'C003', amount: 500, category: 'Healthcare', merchant: 'Clinic', transactionDate: '2024-05-15T15:30:00Z', description: 'Consultation'},
          {transactionId: 'T017', cardId: 'C001', amount: 3500, category: 'Education', merchant: 'Book Store', transactionDate: '2024-06-01T12:00:00Z', description: 'Books'},
          {transactionId: 'T018', cardId: 'C002', amount: 1100, category: 'Miscellaneous', merchant: 'Hardware Store', transactionDate: '2024-06-10T14:15:00Z', description: 'Tools'},
          {transactionId: 'T019', cardId: 'C004', amount: 1500, category: 'Food & Dining', merchant: 'Cafe', transactionDate: '2024-06-15T17:00:00Z', description: 'Coffee & snacks'},
          {transactionId: 'T020', cardId: 'C003', amount: 2800, category: 'Shopping', merchant: 'Fashion Store', transactionDate: '2024-07-01T11:30:00Z', description: 'Apparel'}
        ]
      };
      return {
        get: function(endpoint) {
          if (mockMode) {
            var deferred = $q.defer();
            setTimeout(function() {
              if (endpoint.indexOf('/cards/summary') > -1) {
                deferred.resolve({data: mockData.cardSummaries});
              } else if (endpoint.indexOf('/cards') > -1) {
                deferred.resolve({data: mockData.cardSummaries});
              } else if (endpoint.indexOf('/transactions') > -1) {
                deferred.resolve({data: mockData.transactions});
              } else {
                deferred.reject({status: 404, statusText: 'Not Found'});
              }
            }, 300);
            return deferred.promise;
          }
          return $http.get(baseUrl + endpoint);
        }
      };
    }]);
})();