(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('creditCardDataService', ['$http', '$q', function($http, $q) {
      var baseUrl = '/api';
      return {
        getCardsSummary: function() {
          var cardsPromise = $http.get(baseUrl + '/cards/summary');
          var transactionsPromise = $http.get(baseUrl + '/transactions/current-month');
          return $q.all({
            cardsSummary: cardsPromise,
            transactions: transactionsPromise
          }).then(function(results) {
            return {
              cardsSummary: results.cardsSummary.data,
              transactions: results.transactions.data
            };
          }).catch(function(error) {
            console.error('Error fetching cards summary:', error);
            return {
              cardsSummary: [],
              transactions: []
            };
          });
        }
      };
    }]);
})();