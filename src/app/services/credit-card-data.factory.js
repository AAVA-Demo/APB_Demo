(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', CreditCardDataFactory);
  CreditCardDataFactory.$inject = ['$http', '$q'];
  function CreditCardDataFactory($http, $q) {
    var cache = null;
    var service = {
      getAllCards: getAllCards,
      getDashboardData: getDashboardData
    };
    return service;
    function getAllCards() {
      if (cache) {
        return $q.resolve(cache);
      }
      return $http.get('/api/cards').then(function(response) {
        cache = response.data.cards || [];
        return cache;
      }).catch(function(error) {
        return $q.reject(error);
      });
    }
    function getDashboardData() {
      return $http.get('/api/kpis').then(function(response) {
        return response.data;
      }).catch(function() {
        return getAllCards().then(function(cards) {
          var kpis = {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            lastUpdated: new Date().toISOString()
          };
          cards.forEach(function(card) {
            kpis.monthlySpend += card.monthlySpend || 0;
            kpis.totalCreditLimit += card.creditLimit || 0;
            kpis.availableCredit += card.availableCredit || 0;
            kpis.outstandingAmount += card.outstandingAmount || 0;
          });
          return {
            kpis: kpis,
            cardCount: cards.length,
            cards: cards
          };
        });
      });
    }
  }
})();