(function() {
  'use strict';
  angular.module('creditCard.management').factory('CardApiService', CardApiService);
  CardApiService.$inject = ['$http', '$q'];
  function CardApiService($http, $q) {
    return {
      getCardDetails: getCardDetails
    };
    function getCardDetails(cardId) {
      const mockCards = {
        'card001': {
          cardId: 'card001',
          cardNumber: '**** **** **** 1234',
          cardHolderName: 'John Doe',
          bankName: 'HDFC Bank',
          cardType: 'Visa',
          creditLimit: 50000,
          availableCredit: 37500,
          outstandingAmount: 12500,
          expiryDate: '12/25',
          status: 'Active'
        },
        'card002': {
          cardId: 'card002',
          cardNumber: '**** **** **** 5678',
          cardHolderName: 'John Doe',
          bankName: 'ICICI Bank',
          cardType: 'MasterCard',
          creditLimit: 100000,
          availableCredit: 75000,
          outstandingAmount: 25000,
          expiryDate: '06/26',
          status: 'Active'
        },
        'card003': {
          cardId: 'card003',
          cardNumber: '**** **** **** 9012',
          cardHolderName: 'John Doe',
          bankName: 'SBI',
          cardType: 'Visa',
          creditLimit: 75000,
          availableCredit: 57000,
          outstandingAmount: 18000,
          expiryDate: '03/27',
          status: 'Active'
        }
      };
      return $q.resolve(mockCards[cardId] || {});
    }
  }
})();