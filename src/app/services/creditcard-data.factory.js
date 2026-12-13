(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    var apiBase = '/api';
    return {
      getAllCards: function(userId) {
        var deferred = $q.defer();
        var mockData = [
          {cardId: 'card-001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500, currentMonthSpend: 8500, expiryDate: '12/25', isActive: true, userId: userId},
          {cardId: 'card-002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 30000, availableCredit: 22000, outstandingAmount: 8000, monthlySpend: 5200, currentMonthSpend: 5200, expiryDate: '06/26', isActive: true, userId: userId},
          {cardId: 'card-003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 75000, availableCredit: 60000, outstandingAmount: 15000, monthlySpend: 12300, currentMonthSpend: 12300, expiryDate: '09/27', isActive: true, userId: userId}
        ];
        deferred.resolve(mockData);
        return deferred.promise;
      }
    };
  }]);
})();