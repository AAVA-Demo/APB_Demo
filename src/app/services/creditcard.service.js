angular.module('creditCardApp')
  .service('CreditCardService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
    this.getAllCards = function() {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.creditCards)
        .then(response => response.data)
        .catch(error => {
          console.error('Error fetching credit cards:', error);
          return $q.reject(error);
        });
    };
    this.getMockCards = function() {
      return $q.resolve([
        {cardId: 'C001', cardNumber: '**** 1234', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500},
        {cardId: 'C002', cardNumber: '**** 5678', cardType: 'Mastercard', creditLimit: 30000, availableCredit: 20000, outstandingAmount: 10000, monthlySpend: 5200},
        {cardId: 'C003', cardNumber: '**** 9012', cardType: 'Amex', creditLimit: 70000, availableCredit: 50000, outstandingAmount: 20000, monthlySpend: 12300}
      ]);
    };
  }]);