(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var vm = this;
      var apiUrl = '/api/transactions';
      vm.fetchTransactions = function(dateRange) {
        var deferred = $q.defer();
        var params = {};
        if (dateRange && dateRange.startDate) params.startDate = dateRange.startDate;
        if (dateRange && dateRange.endDate) params.endDate = dateRange.endDate;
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
      vm.getMockTransactionsForAnalytics = function() {
        var deferred = $q.defer();
        var mockData = [
          { transactionId: 'txn001', cardId: 'card001', amount: 125.50, date: new Date('2024-01-15'), merchantName: 'Starbucks', category: 'Food & Dining' },
          { transactionId: 'txn002', cardId: 'card001', amount: 45.00, date: new Date('2024-01-14'), merchantName: 'Shell Gas', category: 'Fuel' },
          { transactionId: 'txn003', cardId: 'card002', amount: 299.99, date: new Date('2024-01-13'), merchantName: 'Amazon', category: 'Shopping' },
          { transactionId: 'txn004', cardId: 'card002', amount: 850.00, date: new Date('2024-01-12'), merchantName: 'Delta Airlines', category: 'Travel' },
          { transactionId: 'txn005', cardId: 'card003', amount: 75.00, date: new Date('2024-01-11'), merchantName: 'AMC Theaters', category: 'Entertainment' },
          { transactionId: 'txn006', cardId: 'card003', amount: 120.00, date: new Date('2024-01-10'), merchantName: 'Electric Company', category: 'Utilities' },
          { transactionId: 'txn007', cardId: 'card001', amount: 200.00, date: new Date('2024-01-09'), merchantName: 'City Hospital', category: 'Healthcare' },
          { transactionId: 'txn008', cardId: 'card002', amount: 450.00, date: new Date('2024-01-08'), merchantName: 'University Bookstore', category: 'Education' },
          { transactionId: 'txn009', cardId: 'card001', amount: 35.00, date: new Date('2024-01-07'), merchantName: 'Local Store', category: 'Miscellaneous' },
          { transactionId: 'txn010', cardId: 'card003', amount: 180.00, date: new Date('2024-01-06'), merchantName: 'Restaurant', category: 'Food & Dining' },
          { transactionId: 'txn011', cardId: 'card001', amount: 95.00, date: new Date('2023-12-28'), merchantName: 'Grocery Store', category: 'Food & Dining' },
          { transactionId: 'txn012', cardId: 'card002', amount: 60.00, date: new Date('2023-12-25'), merchantName: 'Gas Station', category: 'Fuel' },
          { transactionId: 'txn013', cardId: 'card003', amount: 320.00, date: new Date('2023-12-20'), merchantName: 'Best Buy', category: 'Shopping' },
          { transactionId: 'txn014', cardId: 'card001', amount: 1200.00, date: new Date('2023-12-15'), merchantName: 'Hotel Booking', category: 'Travel' },
          { transactionId: 'txn015', cardId: 'card002', amount: 55.00, date: new Date('2023-12-10'), merchantName: 'Concert Tickets', category: 'Entertainment' },
          { transactionId: 'txn016', cardId: 'card003', amount: 85.00, date: new Date('2023-12-05'), merchantName: 'Water Bill', category: 'Utilities' },
          { transactionId: 'txn017', cardId: 'card001', amount: 150.00, date: new Date('2023-11-28'), merchantName: 'Pharmacy', category: 'Healthcare' },
          { transactionId: 'txn018', cardId: 'card002', amount: 380.00, date: new Date('2023-11-20'), merchantName: 'Online Course', category: 'Education' },
          { transactionId: 'txn019', cardId: 'card003', amount: 42.00, date: new Date('2023-11-15'), merchantName: 'Hardware Store', category: 'Miscellaneous' },
          { transactionId: 'txn020', cardId: 'card001', amount: 210.00, date: new Date('2023-11-10'), merchantName: 'Fine Dining', category: 'Food & Dining' }
        ];
        deferred.resolve(mockData);
        return deferred.promise;
      };
    }]);
})();