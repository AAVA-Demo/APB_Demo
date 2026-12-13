(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('CreditCardService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var self = this;
      self.getAllCards = function() {
        return $http.get(API_ENDPOINTS.cards)
          .then(function(response) {
            if (response.data && Array.isArray(response.data)) {
              return response.data;
            } else {
              return self.getMockCards();
            }
          })
          .catch(function(error) {
            console.warn('API call failed, returning mock data:', error);
            return self.getMockCards();
          });
      };
      self.getMockCards = function() {
        return [
          {
            cardId: 'card001',
            cardNumber: '**** **** **** 1234',
            cardHolderName: 'John Doe',
            creditLimit: 50000,
            currentBalance: 15000,
            availableCredit: 35000,
            outstandingAmount: 15000,
            monthlySpend: 8500,
            lastUpdated: new Date()
          },
          {
            cardId: 'card002',
            cardNumber: '**** **** **** 5678',
            cardHolderName: 'John Doe',
            creditLimit: 30000,
            currentBalance: 8000,
            availableCredit: 22000,
            outstandingAmount: 8000,
            monthlySpend: 4200,
            lastUpdated: new Date()
          },
          {
            cardId: 'card003',
            cardNumber: '**** **** **** 9012',
            cardHolderName: 'John Doe',
            creditLimit: 75000,
            currentBalance: 25000,
            availableCredit: 50000,
            outstandingAmount: 25000,
            monthlySpend: 12300,
            lastUpdated: new Date()
          }
        ];
      };
    }]);
  CreditCardService.$inject = ['$http', '$q', 'API_ENDPOINTS'];
})();