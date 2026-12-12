(function() {
  'use strict';
  angular.module('app.analytics').factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
    var factory = {};
    factory.fetchTransactions = function() {
      var deferred = $q.defer();
      var mockTransactions = [
        {id: 't1', cardId: 'card1', amount: 2500, currency: 'INR', merchantName: 'Swiggy Restaurant', category: 'Food & Dining', transactionDate: new Date('2024-01-15'), description: 'Food order'},
        {id: 't2', cardId: 'card1', amount: 3000, currency: 'INR', merchantName: 'HP Petrol Pump', category: 'Fuel', transactionDate: new Date('2024-01-18'), description: 'Fuel'},
        {id: 't3', cardId: 'card2', amount: 15000, currency: 'INR', merchantName: 'Amazon India', category: 'Shopping', transactionDate: new Date('2024-01-20'), description: 'Electronics'},
        {id: 't4', cardId: 'card2', amount: 8000, currency: 'INR', merchantName: 'Uber Rides', category: 'Travel', transactionDate: new Date('2024-01-22'), description: 'Cab fare'},
        {id: 't5', cardId: 'card3', amount: 1200, currency: 'INR', merchantName: 'PVR Cinemas', category: 'Entertainment', transactionDate: new Date('2024-01-25'), description: 'Movie tickets'},
        {id: 't6', cardId: 'card3', amount: 2000, currency: 'INR', merchantName: 'Electricity Board', category: 'Utilities', transactionDate: new Date('2024-02-01'), description: 'Bill payment'},
        {id: 't7', cardId: 'card1', amount: 5000, currency: 'INR', merchantName: 'Apollo Pharmacy', category: 'Healthcare', transactionDate: new Date('2024-02-05'), description: 'Medicines'},
        {id: 't8', cardId: 'card2', amount: 12000, currency: 'INR', merchantName: 'Coursera', category: 'Education', transactionDate: new Date('2024-02-10'), description: 'Online course'},
        {id: 't9', cardId: 'card1', amount: 3500, currency: 'INR', merchantName: 'Local Store', category: 'Miscellaneous', transactionDate: new Date('2024-02-15'), description: 'General shopping'},
        {id: 't10', cardId: 'card3', amount: 4500, currency: 'INR', merchantName: 'Zomato Food', category: 'Food & Dining', transactionDate: new Date('2024-02-20'), description: 'Dining out'}
      ];
      setTimeout(function() {
        deferred.resolve(mockTransactions);
      }, 400);
      return deferred.promise;
    };
    return factory;
  }]);
})();