(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('cardRepositoryService', ['$http', '$q', 'authService', function($http, $q, authService) {
      var self = this;
      var API_BASE = '/api';
      
      self.fetchUserCards = function(token) {
        var deferred = $q.defer();
        
        $http({
          method: 'GET',
          url: API_BASE + '/cards',
          headers: {'Authorization': 'Bearer ' + token}
        })
        .then(function(response) {
          deferred.resolve(response.data || self.getMockCards());
        })
        .catch(function(error) {
          deferred.resolve(self.getMockCards());
        });
        
        return deferred.promise;
      };
      
      self.fetchCardById = function(cardId) {
        var deferred = $q.defer();
        var token = authService.getUserToken();
        
        $http({
          method: 'GET',
          url: API_BASE + '/cards/' + cardId,
          headers: {'Authorization': 'Bearer ' + token}
        })
        .then(function(response) {
          deferred.resolve(response.data || self.getMockCards().find(function(c) { return c.cardId === cardId; }));
        })
        .catch(function(error) {
          deferred.resolve(self.getMockCards().find(function(c) { return c.cardId === cardId; }));
        });
        
        return deferred.promise;
      };
      
      self.getMockCards = function() {
        return [
          {
            cardId: 'c1',
            cardNumber: '**** 1234',
            cardType: 'Visa',
            bankName: 'HDFC Bank',
            cardholderName: 'John Doe',
            creditLimit: 50000,
            currentBalance: 15000,
            availableCredit: 35000,
            outstandingAmount: 15000,
            expiryDate: '12/25',
            status: 'Active'
          },
          {
            cardId: 'c2',
            cardNumber: '**** 5678',
            cardType: 'Mastercard',
            bankName: 'ICICI Bank',
            cardholderName: 'John Doe',
            creditLimit: 100000,
            currentBalance: 45000,
            availableCredit: 55000,
            outstandingAmount: 45000,
            expiryDate: '06/26',
            status: 'Active'
          },
          {
            cardId: 'c3',
            cardNumber: '**** 9012',
            cardType: 'Visa',
            bankName: 'SBI',
            cardholderName: 'John Doe',
            creditLimit: 75000,
            currentBalance: 20000,
            availableCredit: 55000,
            outstandingAmount: 20000,
            expiryDate: '03/27',
            status: 'Active'
          },
          {
            cardId: 'c4',
            cardNumber: '**** 3456',
            cardType: 'Amex',
            bankName: 'American Express',
            cardholderName: 'John Doe',
            creditLimit: 150000,
            currentBalance: 60000,
            availableCredit: 90000,
            outstandingAmount: 60000,
            expiryDate: '09/25',
            status: 'Active'
          },
          {
            cardId: 'c5',
            cardNumber: '**** 7890',
            cardType: 'Visa',
            bankName: 'Axis Bank',
            cardholderName: 'John Doe',
            creditLimit: 80000,
            currentBalance: 25000,
            availableCredit: 55000,
            outstandingAmount: 25000,
            expiryDate: '11/26',
            status: 'Active'
          }
        ];
      };
    }]);
})();