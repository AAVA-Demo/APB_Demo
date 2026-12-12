(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', CreditCardService);
  CreditCardService.$inject = ['$http', '$q'];
  function CreditCardService($http, $q) {
    var service = {
      getKPIData: getKPIData
    };
    return service;
    function getKPIData() {
      var deferred = $q.defer();
      $http.get('/api/creditcards/kpi')
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function() {
          var mockData = {
            userId: 'user-001',
            monthlySpend: 45678.50,
            totalCreditLimit: 500000,
            availableCredit: 354321.50,
            outstandingAmount: 145678.50,
            lastUpdated: new Date(),
            cards: [
              { cardId: 'card-001', cardNumber: '4532********1234', cardType: 'Visa', creditLimit: 200000, currentBalance: 65432.10, availableCredit: 134567.90 },
              { cardId: 'card-002', cardNumber: '5425********5678', cardType: 'Mastercard', creditLimit: 150000, currentBalance: 45123.20, availableCredit: 104876.80 },
              { cardId: 'card-003', cardNumber: '3782********9012', cardType: 'Amex', creditLimit: 150000, currentBalance: 35123.20, availableCredit: 114876.80 }
            ]
          };
          deferred.resolve(mockData);
        });
      return deferred.promise;
    }
  }
})();