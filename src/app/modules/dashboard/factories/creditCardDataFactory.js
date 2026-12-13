(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('creditCardDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var factory = {};
      var mockCards = [
        {
          cardId: 'CC001',
          cardNumber: '**** **** **** 1234',
          cardType: 'Visa',
          creditLimit: 50000,
          availableCredit: 35000,
          outstandingAmount: 15000,
          monthlySpend: 12500,
          status: 'Active'
        },
        {
          cardId: 'CC002',
          cardNumber: '**** **** **** 5678',
          cardType: 'Mastercard',
          creditLimit: 75000,
          availableCredit: 60000,
          outstandingAmount: 15000,
          monthlySpend: 18000,
          status: 'Active'
        },
        {
          cardId: 'CC003',
          cardNumber: '**** **** **** 9012',
          cardType: 'American Express',
          creditLimit: 100000,
          availableCredit: 85000,
          outstandingAmount: 15000,
          monthlySpend: 22000,
          status: 'Active'
        }
      ];
      factory.fetchAllCards = function() {
        return $q.resolve(mockCards);
      };
      return factory;
    }]);
})();