(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      var self = this;
      var cache = $cacheFactory('transactionCache');
      self.getMonthlyTransactions = function() {
        var deferred = $q.defer();
        var currentMonth = new Date().toISOString().substring(0, 7);
        var cacheKey = 'monthly_' + currentMonth;
        var cached = cache.get(cacheKey);
        if (cached) {
          deferred.resolve(cached);
          return deferred.promise;
        }
        $http.get('/api/transactions', {
          params: { month: currentMonth }
        }).then(function(response) {
          cache.put(cacheKey, response.data);
          deferred.resolve(response.data);
        }).catch(function(error) {
          var mockData = [
            {transactionId: 't1', date: new Date(), description: 'Grocery Store', category: 'Food & Dining', amount: 125.50, cardId: 'card-001'},
            {transactionId: 't2', date: new Date(), description: 'Gas Station', category: 'Fuel', amount: 45.00, cardId: 'card-002'},
            {transactionId: 't3', date: new Date(), description: 'Online Shopping', category: 'Shopping', amount: 230.75, cardId: 'card-001'}
          ];
          deferred.resolve(mockData);
        });
        return deferred.promise;
      };
      self.getCategorizedTransactions = function() {
        var deferred = $q.defer();
        var cacheKey = 'categorized_all';
        var cached = cache.get(cacheKey);
        if (cached) {
          deferred.resolve(cached);
          return deferred.promise;
        }
        $http.get('/api/transactions', {
          params: { categorized: true }
        }).then(function(response) {
          cache.put(cacheKey, response.data);
          deferred.resolve(response.data);
        }).catch(function(error) {
          var mockData = [
            {transactionId: 't1', date: new Date('2024-01-15'), description: 'Restaurant', category: 'Food & Dining', amount: 85.50, cardId: 'card-001'},
            {transactionId: 't2', date: new Date('2024-01-16'), description: 'Gas Station', category: 'Fuel', amount: 50.00, cardId: 'card-002'},
            {transactionId: 't3', date: new Date('2024-01-17'), description: 'Mall', category: 'Shopping', amount: 320.00, cardId: 'card-001'},
            {transactionId: 't4', date: new Date('2024-01-18'), description: 'Flight Ticket', category: 'Travel', amount: 450.00, cardId: 'card-003'},
            {transactionId: 't5', date: new Date('2024-01-19'), description: 'Movie Theater', category: 'Entertainment', amount: 35.00, cardId: 'card-001'},
            {transactionId: 't6', date: new Date('2024-01-20'), description: 'Electric Bill', category: 'Utilities', amount: 120.00, cardId: 'card-002'},
            {transactionId: 't7', date: new Date('2024-02-10'), description: 'Pharmacy', category: 'Healthcare', amount: 65.00, cardId: 'card-001'},
            {transactionId: 't8', date: new Date('2024-02-12'), description: 'Online Course', category: 'Education', amount: 199.00, cardId: 'card-003'},
            {transactionId: 't9', date: new Date('2024-02-15'), description: 'Coffee Shop', category: 'Food & Dining', amount: 12.50, cardId: 'card-002'},
            {transactionId: 't10', date: new Date('2024-02-20'), description: 'Grocery', category: 'Food & Dining', amount: 145.75, cardId: 'card-001'},
            {transactionId: 't11', date: new Date('2024-03-05'), description: 'Gas', category: 'Fuel', amount: 55.00, cardId: 'card-002'},
            {transactionId: 't12', date: new Date('2024-03-08'), description: 'Clothing Store', category: 'Shopping', amount: 280.00, cardId: 'card-003'},
            {transactionId: 't13', date: new Date('2024-03-10'), description: 'Hotel Booking', category: 'Travel', amount: 350.00, cardId: 'card-001'},
            {transactionId: 't14', date: new Date('2024-03-12'), description: 'Concert Tickets', category: 'Entertainment', amount: 120.00, cardId: 'card-002'},
            {transactionId: 't15', date: new Date('2024-03-15'), description: 'Water Bill', category: 'Utilities', amount: 45.00, cardId: 'card-001'},
            {transactionId: 't16', date: new Date('2024-04-01'), description: 'Doctor Visit', category: 'Healthcare', amount: 150.00, cardId: 'card-003'},
            {transactionId: 't17', date: new Date('2024-04-05'), description: 'Books', category: 'Education', amount: 75.00, cardId: 'card-002'},
            {transactionId: 't18', date: new Date('2024-04-10'), description: 'Misc Purchase', category: 'Miscellaneous', amount: 30.00, cardId: 'card-001'}
          ];
          deferred.resolve(mockData);
        });
        return deferred.promise;
      };
      self.getTransactionHistory = function(limit, offset) {
        var deferred = $q.defer();
        $http.get('/api/transactions', {
          params: { limit: limit, offset: offset }
        }).then(function(response) {
          deferred.resolve(response.data);
        }).catch(function(error) {
          self.getCategorizedTransactions().then(function(data) {
            var paginated = data.slice(offset, offset + limit);
            deferred.resolve(paginated);
          });
        });
        return deferred.promise;
      };
    }]);
})();