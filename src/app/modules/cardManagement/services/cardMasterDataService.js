(function() {
  'use strict';
  angular.module('cardManagement')
    .factory('cardMasterDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var service = {
        fetchCardDetails: fetchCardDetails
      };
      return service;

      function fetchCardDetails(cardId) {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId)
          .then(function(response) {
            return response.data || generateMockCard(cardId);
          })
          .catch(function(error) {
            console.error('Error fetching card details:', error);
            return generateMockCard(cardId);
          });
      }

      function generateMockCard(cardId) {
        var mockCards = {
          'CC001': { cardId: 'CC001', userId: 'USER001', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 10000, currentBalance: 3500, availableCredit: 6500, status: 'Active', expiryDate: new Date('2026-12-31'), cardHolderName: 'John Doe' },
          'CC002': { cardId: 'CC002', userId: 'USER001', cardNumber: '**** **** **** 5678', cardType: 'Mastercard', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, status: 'Active', expiryDate: new Date('2027-06-30'), cardHolderName: 'John Doe' },
          'CC003': { cardId: 'CC003', userId: 'USER001', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, status: 'Active', expiryDate: new Date('2025-03-31'), cardHolderName: 'John Doe' },
          'CC004': { cardId: 'CC004', userId: 'USER001', cardNumber: '**** **** **** 3456', cardType: 'Visa', creditLimit: 12000, currentBalance: 4000, availableCredit: 8000, status: 'Active', expiryDate: new Date('2026-09-30'), cardHolderName: 'John Doe' },
          'CC005': { cardId: 'CC005', userId: 'USER001', cardNumber: '**** **** **** 7890', cardType: 'Mastercard', creditLimit: 18000, currentBalance: 6000, availableCredit: 12000, status: 'Blocked', expiryDate: new Date('2027-01-31'), cardHolderName: 'John Doe' },
          'CC006': { cardId: 'CC006', userId: 'USER001', cardNumber: '**** **** **** 2345', cardType: 'Visa', creditLimit: 8000, currentBalance: 2000, availableCredit: 6000, status: 'Active', expiryDate: new Date('2026-05-31'), cardHolderName: 'John Doe' },
          'CC007': { cardId: 'CC007', userId: 'USER001', cardNumber: '**** **** **** 6789', cardType: 'Amex', creditLimit: 25000, currentBalance: 10000, availableCredit: 15000, status: 'Active', expiryDate: new Date('2028-02-28'), cardHolderName: 'John Doe' },
          'CC008': { cardId: 'CC008', userId: 'USER001', cardNumber: '**** **** **** 0123', cardType: 'Mastercard', creditLimit: 14000, currentBalance: 5500, availableCredit: 8500, status: 'Active', expiryDate: new Date('2026-11-30'), cardHolderName: 'John Doe' },
          'CC009': { cardId: 'CC009', userId: 'USER001', cardNumber: '**** **** **** 4567', cardType: 'Visa', creditLimit: 11000, currentBalance: 3000, availableCredit: 8000, status: 'Expired', expiryDate: new Date('2023-08-31'), cardHolderName: 'John Doe' },
          'CC010': { cardId: 'CC010', userId: 'USER001', cardNumber: '**** **** **** 8901', cardType: 'Mastercard', creditLimit: 16000, currentBalance: 7000, availableCredit: 9000, status: 'Active', expiryDate: new Date('2027-04-30'), cardHolderName: 'John Doe' }
        };
        return mockCards[cardId] || { cardId: cardId, cardNumber: '**** **** **** 0000', cardType: 'Unknown', creditLimit: 0, currentBalance: 0, availableCredit: 0, status: 'Unknown', expiryDate: new Date(), cardHolderName: 'Unknown' };
      }
    }]);
})();