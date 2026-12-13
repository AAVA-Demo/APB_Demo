(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('CreditCardService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/creditcards';
      this.fetchCreditCards = function() {
        return $http.get(API_BASE)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            const mockData = [
              {cardId: 'C001', cardNumber: '****1234', cardHolderName: 'John Doe', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, cardType: 'Visa', expiryDate: '12/2025'},
              {cardId: 'C002', cardNumber: '****5678', cardHolderName: 'John Doe', creditLimit: 30000, availableCredit: 20000, outstandingAmount: 10000, cardType: 'MasterCard', expiryDate: '06/2026'}
            ];
            return $q.resolve(mockData);
          });
      };
    }]);
})();