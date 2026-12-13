(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('kpiAggregationService', ['$http', '$q', function($http, $q) {
      this.getKPIs = function() {
        const deferred = $q.defer();
        $http.get('/api/creditcards/kpis').then(function(response) {
          const data = response.data;
          const kpis = {
            monthlySpend: data.monthlySpend || 0,
            totalCreditLimit: data.totalCreditLimit || 0,
            totalAvailableCredit: data.totalAvailableCredit || 0,
            totalOutstanding: data.totalOutstanding || 0,
            cards: data.cards || []
          };
          deferred.resolve(kpis);
        }).catch(function(error) {
          const mockData = {
            monthlySpend: 15420.50,
            totalCreditLimit: 150000,
            totalAvailableCredit: 98500,
            totalOutstanding: 51500,
            cards: [
              {
                cardId: 'card1',
                cardNumber: '**** **** **** 1234',
                cardType: 'Visa',
                creditLimit: 50000,
                availableCredit: 35000,
                outstandingAmount: 15000
              },
              {
                cardId: 'card2',
                cardNumber: '**** **** **** 5678',
                cardType: 'MasterCard',
                creditLimit: 100000,
                availableCredit: 63500,
                outstandingAmount: 36500
              }
            ]
          };
          deferred.resolve(mockData);
        });
        return deferred.promise;
      };
    }]);
})();