(function() {
  'use strict';
  angular.module('app.transactions')
    .service('TransactionService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var vm = this;
      var apiUrl = '/api/transactions';
      vm.getTransactions = function(filters, pagination) {
        var deferred = $q.defer();
        var params = {
          cardId: filters.cardId || 'all',
          page: pagination.currentPage || 1,
          size: pagination.pageSize || 20
        };
        if (filters.dateFrom) params.dateFrom = filters.dateFrom;
        if (filters.dateTo) params.dateTo = filters.dateTo;
        if (filters.searchText) params.search = filters.searchText;
        $http({
          method: 'GET',
          url: apiUrl,
          params: params,
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      vm.getTransactionById = function(transactionId) {
        var deferred = $q.defer();
        $http({
          method: 'GET',
          url: apiUrl + '/' + transactionId,
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      vm.getMockTransactions = function(filters) {
        var deferred = $q.defer();
        var mockTransactions = [
          { transactionId: 'txn001', cardId: 'card001', cardNumber: '1234', cardType: 'Visa', amount: 125.50, currency: 'USD', transactionDate: new Date('2024-01-15'), merchantName: 'Starbucks', merchantCategory: 'Food & Dining', description: 'Coffee purchase', status: 'Posted' },
          { transactionId: 'txn002', cardId: 'card001', cardNumber: '1234', cardType: 'Visa', amount: 45.00, currency: 'USD', transactionDate: new Date('2024-01-14'), merchantName: 'Shell Gas', merchantCategory: 'Fuel', description: 'Gas station', status: 'Posted' },
          { transactionId: 'txn003', cardId: 'card002', cardNumber: '5678', cardType: 'MasterCard', amount: 299.99, currency: 'USD', transactionDate: new Date('2024-01-13'), merchantName: 'Amazon', merchantCategory: 'Shopping', description: 'Online shopping', status: 'Posted' },
          { transactionId: 'txn004', cardId: 'card002', cardNumber: '5678', cardType: 'MasterCard', amount: 850.00, currency: 'USD', transactionDate: new Date('2024-01-12'), merchantName: 'Delta Airlines', merchantCategory: 'Travel', description: 'Flight booking', status: 'Posted' },
          { transactionId: 'txn005', cardId: 'card003', cardNumber: '9012', cardType: 'Amex', amount: 75.00, currency: 'USD', transactionDate: new Date('2024-01-11'), merchantName: 'AMC Theaters', merchantCategory: 'Entertainment', description: 'Movie tickets', status: 'Posted' },
          { transactionId: 'txn006', cardId: 'card003', cardNumber: '9012', cardType: 'Amex', amount: 120.00, currency: 'USD', transactionDate: new Date('2024-01-10'), merchantName: 'Electric Company', merchantCategory: 'Utilities', description: 'Monthly bill', status: 'Posted' },
          { transactionId: 'txn007', cardId: 'card001', cardNumber: '1234', cardType: 'Visa', amount: 200.00, currency: 'USD', transactionDate: new Date('2024-01-09'), merchantName: 'City Hospital', merchantCategory: 'Healthcare', description: 'Medical consultation', status: 'Posted' },
          { transactionId: 'txn008', cardId: 'card002', cardNumber: '5678', cardType: 'MasterCard', amount: 450.00, currency: 'USD', transactionDate: new Date('2024-01-08'), merchantName: 'University Bookstore', merchantCategory: 'Education', description: 'Textbooks', status: 'Posted' },
          { transactionId: 'txn009', cardId: 'card001', cardNumber: '1234', cardType: 'Visa', amount: 35.00, currency: 'USD', transactionDate: new Date('2024-01-07'), merchantName: 'Local Store', merchantCategory: 'Miscellaneous', description: 'General purchase', status: 'Pending' },
          { transactionId: 'txn010', cardId: 'card003', cardNumber: '9012', cardType: 'Amex', amount: 180.00, currency: 'USD', transactionDate: new Date('2024-01-06'), merchantName: 'Restaurant', merchantCategory: 'Food & Dining', description: 'Dinner', status: 'Posted' }
        ];
        var filtered = mockTransactions;
        if (filters && filters.cardId && filters.cardId !== 'all') {
          filtered = filtered.filter(function(txn) { return txn.cardId === filters.cardId; });
        }
        if (filters && filters.searchText) {
          var search = filters.searchText.toLowerCase();
          filtered = filtered.filter(function(txn) {
            return txn.merchantName.toLowerCase().indexOf(search) > -1 || txn.description.toLowerCase().indexOf(search) > -1;
          });
        }
        deferred.resolve({ transactions: filtered, totalItems: filtered.length });
        return deferred.promise;
      };
      vm.getMockTransactionById = function(transactionId) {
        var deferred = $q.defer();
        vm.getMockTransactions().then(function(data) {
          var txn = data.transactions.find(function(t) { return t.transactionId === transactionId; });
          if (txn) {
            deferred.resolve(txn);
          } else {
            deferred.reject('Transaction not found');
          }
        });
        return deferred.promise;
      };
    }]);
})();