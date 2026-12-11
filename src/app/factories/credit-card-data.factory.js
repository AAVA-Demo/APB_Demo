(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', CreditCardDataFactory);
  CreditCardDataFactory.$inject = ['$http', '$q'];
  function CreditCardDataFactory($http, $q) {
    var API_BASE = '/api';
    var cache = { cards: null, transactions: null, timestamp: null };
    var CACHE_TTL = 60000;
    var factory = {
      fetchAllCards: fetchAllCards,
      fetchMonthlyTransactions: fetchMonthlyTransactions
    };
    return factory;
    function fetchAllCards() {
      var now = Date.now();
      if (cache.cards && cache.timestamp && (now - cache.timestamp < CACHE_TTL)) {
        return $q.resolve(cache.cards);
      }
      var deferred = $q.defer();
      $http.get(API_BASE + '/cards').then(function(response) {
        cache.cards = response.data || [];
        cache.timestamp = Date.now();
        deferred.resolve(cache.cards);
      }, function(error) {
        if (cache.cards) {
          deferred.resolve(cache.cards);
        } else {
          deferred.reject(error);
        }
      });
      return deferred.promise;
    }
    function fetchMonthlyTransactions() {
      var deferred = $q.defer();
      var now = new Date();
      var month = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
      $http.get(API_BASE + '/transactions', { params: { month: month } }).then(function(response) {
        cache.transactions = response.data || [];
        deferred.resolve(cache.transactions);
      }, function(error) {
        if (cache.transactions) {
          deferred.resolve(cache.transactions);
        } else {
          deferred.reject(error);
        }
      });
      return deferred.promise;
    }
  }
})();