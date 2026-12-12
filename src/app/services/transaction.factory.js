(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionFactory', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';

    function fetchSpending() {
      return $http.get(API_BASE + '/transactions').then(response => {
        return response.data;
      }).catch(() => {
        return getMockSpending();
      });
    }

    function getMockSpending() {
      return [
        { cardId: 'C001', monthlySpend: 12000, lastUpdated: new Date() },
        { cardId: 'C002', monthlySpend: 25000, lastUpdated: new Date() },
        { cardId: 'C003', monthlySpend: 18000, lastUpdated: new Date() }
      ];
    }

    return {
      fetchSpending: fetchSpending
    };
  }]);
})();