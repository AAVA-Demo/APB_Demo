(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardDataFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const factory = {};
      const mockCards = [
        {
          cardId: 'CC001',
          cardNumber: '**** **** **** 1234',
          cardHolderName: 'John Doe',
          bankName: 'Chase Bank',
          cardType: 'Visa',
          creditLimit: 10000,
          outstandingBalance: 2500,
          availableCredit: 7500,
          status: 'Active',
          expiryDate: '12/2026',
          lastUpdated: new Date()
        },
        {
          cardId: 'CC002',
          cardNumber: '**** **** **** 5678',
          cardHolderName: 'John Doe',
          bankName: 'Bank of America',
          cardType: 'MasterCard',
          creditLimit: 15000,
          outstandingBalance: 4200,
          availableCredit: 10800,
          status: 'Active',
          expiryDate: '08/2027',
          lastUpdated: new Date()
        },
        {
          cardId: 'CC003',
          cardNumber: '**** **** **** 9012',
          cardHolderName: 'John Doe',
          bankName: 'Citibank',
          cardType: 'Amex',
          creditLimit: 20000,
          outstandingBalance: 8300,
          availableCredit: 11700,
          status: 'Active',
          expiryDate: '03/2028',
          lastUpdated: new Date()
        },
        {
          cardId: 'CC004',
          cardNumber: '**** **** **** 3456',
          cardHolderName: 'John Doe',
          bankName: 'Wells Fargo',
          cardType: 'Visa',
          creditLimit: 8000,
          outstandingBalance: 1500,
          availableCredit: 6500,
          status: 'Active',
          expiryDate: '06/2025',
          lastUpdated: new Date()
        }
      ];
      factory.fetchCards = function() {
        const deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(mockCards));
        }, 500);
        return deferred.promise;
      };
      return factory;
    }]);
})();