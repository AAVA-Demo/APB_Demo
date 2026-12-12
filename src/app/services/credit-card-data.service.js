(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('CreditCardDataService', ['$http', '$q', 'AuthenticationService', function($http, $q, AuthenticationService) {
      var vm = this;
      var mockCards = [
        {cardId: 'card1', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', bankName: 'Chase Bank', creditLimit: 10000, availableCredit: 7500, outstandingAmount: 2500, monthlySpend: 1200, expiryDate: '12/25', isActive: true, lastUpdated: new Date()},
        {cardId: 'card2', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', bankName: 'Citi Bank', creditLimit: 15000, availableCredit: 12000, outstandingAmount: 3000, monthlySpend: 1800, expiryDate: '06/26', isActive: true, lastUpdated: new Date()},
        {cardId: 'card3', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', bankName: 'American Express', creditLimit: 20000, availableCredit: 15000, outstandingAmount: 5000, monthlySpend: 2500, expiryDate: '03/27', isActive: true, lastUpdated: new Date()}
      ];
      var mockTransactions = [
        {transactionId: 't1', cardId: 'card1', amount: 45.50, currency: 'USD', merchantName: 'Starbucks', category: 'Food & Dining', transactionDate: new Date('2024-01-15'), description: 'Coffee', transactionType: 'debit'},
        {transactionId: 't2', cardId: 'card1', amount: 120.00, currency: 'USD', merchantName: 'Shell Gas', category: 'Fuel', transactionDate: new Date('2024-01-16'), description: 'Fuel', transactionType: 'debit'},
        {transactionId: 't3', cardId: 'card2', amount: 250.00, currency: 'USD', merchantName: 'Amazon', category: 'Shopping', transactionDate: new Date('2024-01-17'), description: 'Electronics', transactionType: 'debit'},
        {transactionId: 't4', cardId: 'card2', amount: 500.00, currency: 'USD', merchantName: 'Delta Airlines', category: 'Travel', transactionDate: new Date('2024-01-18'), description: 'Flight ticket', transactionType: 'debit'},
        {transactionId: 't5', cardId: 'card3', amount: 80.00, currency: 'USD', merchantName: 'AMC Theaters', category: 'Entertainment', transactionDate: new Date('2024-01-19'), description: 'Movie tickets', transactionType: 'debit'}
      ];
      vm.getAllCards = function(userId) {
        var deferred = $q.defer();
        var token = AuthenticationService.getToken();
        $http.get('/api/cards?userId=' + userId, {
          headers: {'Authorization': 'Bearer ' + token}
        })
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function(error) {
          deferred.resolve(mockCards);
        });
        return deferred.promise;
      };
      vm.getTransactions = function(userId, months) {
        var deferred = $q.defer();
        var token = AuthenticationService.getToken();
        var url = '/api/transactions?userId=' + userId;
        if (months) url += '&months=' + months;
        $http.get(url, {
          headers: {'Authorization': 'Bearer ' + token}
        })
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function(error) {
          var extendedTransactions = [];
          for (var i = 0; i < 12; i++) {
            mockTransactions.forEach(function(t) {
              var newTrans = angular.copy(t);
              newTrans.transactionId = t.transactionId + '_m' + i;
              var date = new Date();
              date.setMonth(date.getMonth() - i);
              newTrans.transactionDate = date;
              extendedTransactions.push(newTrans);
            });
          }
          deferred.resolve(extendedTransactions);
        });
        return deferred.promise;
      };
    }]);
})();