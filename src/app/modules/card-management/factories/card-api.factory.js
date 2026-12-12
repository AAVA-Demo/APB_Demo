(function() {
  'use strict';
  angular.module('creditCard.management')
    .factory('CardApiFactory', ['$resource', 'API_CONFIG', function($resource, API_CONFIG) {
      return $resource(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/:cardId', {cardId: '@cardId'}, {
        query: {
          method: 'GET',
          isArray: true,
          timeout: API_CONFIG.timeout,
          interceptor: {
            response: function(response) {
              return response.data || [
                {cardId: 'card-001', cardNumber: '4532', cardHolderName: 'John Doe', cardType: 'VISA', status: 'ACTIVE', creditLimit: 200000, availableCredit: 150000, outstandingAmount: 50000, monthlySpend: 8500, expiryDate: '12/25', issuerBank: 'HDFC Bank', isSelected: false},
                {cardId: 'card-002', cardNumber: '5412', cardHolderName: 'John Doe', cardType: 'MASTERCARD', status: 'ACTIVE', creditLimit: 150000, availableCredit: 120000, outstandingAmount: 30000, monthlySpend: 4200, expiryDate: '08/26', issuerBank: 'ICICI Bank', isSelected: false},
                {cardId: 'card-003', cardNumber: '3782', cardHolderName: 'John Doe', cardType: 'AMEX', status: 'ACTIVE', creditLimit: 150000, availableCredit: 114579.50, outstandingAmount: 35420.50, monthlySpend: 2720.50, expiryDate: '03/27', issuerBank: 'American Express', isSelected: false}
              ];
            },
            responseError: function(response) {
              return [
                {cardId: 'card-001', cardNumber: '4532', cardHolderName: 'John Doe', cardType: 'VISA', status: 'ACTIVE', creditLimit: 200000, availableCredit: 150000, outstandingAmount: 50000, monthlySpend: 8500, expiryDate: '12/25', issuerBank: 'HDFC Bank', isSelected: false},
                {cardId: 'card-002', cardNumber: '5412', cardHolderName: 'John Doe', cardType: 'MASTERCARD', status: 'ACTIVE', creditLimit: 150000, availableCredit: 120000, outstandingAmount: 30000, monthlySpend: 4200, expiryDate: '08/26', issuerBank: 'ICICI Bank', isSelected: false},
                {cardId: 'card-003', cardNumber: '3782', cardHolderName: 'John Doe', cardType: 'AMEX', status: 'ACTIVE', creditLimit: 150000, availableCredit: 114579.50, outstandingAmount: 35420.50, monthlySpend: 2720.50, expiryDate: '03/27', issuerBank: 'American Express', isSelected: false}
              ];
            }
          }
        }
      });
    }]);
})();