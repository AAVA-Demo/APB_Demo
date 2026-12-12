(function() {
  'use strict';
  angular.module('app.dashboard')
    .service('CreditCardService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var vm = this;
      var apiUrl = '/api/creditcards';
      vm.getCreditCards = function() {
        var deferred = $q.defer();
        $http({
          method: 'GET',
          url: apiUrl,
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      vm.getMockCreditCards = function() {
        var deferred = $q.defer();
        var mockCards = [
          {
            cardId: 'card001',
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            cardHolderName: 'John Doe',
            expiryDate: '12/25',
            creditLimit: 10000,
            availableCredit: 7500,
            outstandingAmount: 2500,
            monthlySpend: 1200,
            status: 'Active'
          },
          {
            cardId: 'card002',
            cardNumber: '**** **** **** 5678',
            cardType: 'MasterCard',
            cardHolderName: 'John Doe',
            expiryDate: '06/26',
            creditLimit: 15000,
            availableCredit: 12000,
            outstandingAmount: 3000,
            monthlySpend: 1800,
            status: 'Active'
          },
          {
            cardId: 'card003',
            cardNumber: '**** **** **** 9012',
            cardType: 'Amex',
            cardHolderName: 'John Doe',
            expiryDate: '03/27',
            creditLimit: 20000,
            availableCredit: 18000,
            outstandingAmount: 2000,
            monthlySpend: 950,
            status: 'Active'
          }
        ];
        deferred.resolve(mockCards);
        return deferred.promise;
      };
    }]);
})();