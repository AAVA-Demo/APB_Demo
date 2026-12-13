(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var self = this;
      var mockCards = [
        {
          cardId: 'CC001',
          cardNumber: '**** **** **** 1234',
          cardHolderName: 'John Doe',
          bankName: 'Chase Bank',
          cardType: 'Visa',
          creditLimit: 10000,
          availableCredit: 7500,
          outstandingAmount: 2500,
          monthlySpend: 1200,
          dueDate: new Date('2024-02-15'),
          status: 'Active',
          benefits: ['Cashback', 'Travel Insurance']
        },
        {
          cardId: 'CC002',
          cardNumber: '**** **** **** 5678',
          cardHolderName: 'John Doe',
          bankName: 'Bank of America',
          cardType: 'MasterCard',
          creditLimit: 15000,
          availableCredit: 12000,
          outstandingAmount: 3000,
          monthlySpend: 1800,
          dueDate: new Date('2024-02-20'),
          status: 'Active',
          benefits: ['Reward Points', 'Airport Lounge Access']
        },
        {
          cardId: 'CC003',
          cardNumber: '**** **** **** 9012',
          cardHolderName: 'John Doe',
          bankName: 'Citibank',
          cardType: 'Visa',
          creditLimit: 8000,
          availableCredit: 6500,
          outstandingAmount: 1500,
          monthlySpend: 900,
          dueDate: new Date('2024-02-10'),
          status: 'Active',
          benefits: ['Cashback']
        }
      ];
      self.getCardPortfolio = function() {
        var deferred = $q.defer();
        AuthService.validateSession().then(function() {
          setTimeout(function() {
            deferred.resolve(angular.copy(mockCards));
          }, 500);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();