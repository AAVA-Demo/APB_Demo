(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      const API_BASE = '/api/cards';
      this.getAllCards = function() {
        return $http.get(API_BASE)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            const mockData = [
              {cardId: 'C001', cardNumber: '****1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, expiryDate: '12/2025', status: 'Active', issuer: 'HDFC Bank'},
              {cardId: 'C002', cardNumber: '****5678', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 30000, availableCredit: 20000, outstandingAmount: 10000, expiryDate: '06/2026', status: 'Active', issuer: 'ICICI Bank'},
              {cardId: 'C003', cardNumber: '****9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 100000, availableCredit: 80000, outstandingAmount: 20000, expiryDate: '03/2027', status: 'Active', issuer: 'American Express'}
            ];
            return $q.resolve(mockData);
          });
      };
      this.getCardById = function(cardId) {
        return $http.get(API_BASE + '/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            const mockCard = {cardId: cardId, cardNumber: '****1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, expiryDate: '12/2025', status: 'Active', issuer: 'HDFC Bank'};
            return $q.resolve(mockCard);
          });
      };
    }]);
})();