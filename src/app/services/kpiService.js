(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api/cards';
    this.getCardKPIs = function(cardId) {
      return $http.get(API_BASE + '/' + cardId + '/kpis').then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.getMockCardKPIs = function(cardId) {
      const mockKPIs = {
        'C001': {cardId: 'C001', monthlySpend: 1200, totalTransactions: 45, categoryBreakdown: [{category: 'Shopping', amount: 500}, {category: 'Food & Dining', amount: 400}, {category: 'Fuel', amount: 300}]},
        'C002': {cardId: 'C002', monthlySpend: 800, totalTransactions: 32, categoryBreakdown: [{category: 'Travel', amount: 400}, {category: 'Entertainment', amount: 250}, {category: 'Utilities', amount: 150}]},
        'C003': {cardId: 'C003', monthlySpend: 1500, totalTransactions: 58, categoryBreakdown: [{category: 'Shopping', amount: 700}, {category: 'Travel', amount: 500}, {category: 'Food & Dining', amount: 300}]}
      };
      return $q.resolve(mockKPIs[cardId] || {});
    };
  }]);
})();