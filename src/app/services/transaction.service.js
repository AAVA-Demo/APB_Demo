angular.module('creditCardApp').service('TransactionService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
  var cache = $cacheFactory('transactionCache');
  var CACHE_TTL = 30000;
  var BASE_URL = '/api/transactions';

  this.getCurrentMonthTransactions = function() {
    var cacheKey = 'currentMonth';
    var cached = cache.get(cacheKey);
    if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
      return $q.resolve(cached.data);
    }
    return $http.get(BASE_URL + '/current-month').then(function(response) {
      cache.put(cacheKey, { data: response.data, timestamp: Date.now() });
      return response.data;
    });
  };

  this.fetchTransactions = function(startDate, endDate, cardId) {
    var params = { startDate: startDate, endDate: endDate };
    if (cardId) params.cardId = cardId;
    return $http.get(BASE_URL, { params: params }).then(function(response) {
      return response.data;
    });
  };

  this.getCardTransactions = function(cardId, months) {
    months = months || 12;
    var endDate = new Date();
    var startDate = new Date();
    startDate.setMonth(startDate.getMonth() - months);
    return this.fetchTransactions(startDate.toISOString().split('T')[0], endDate.toISOString().split('T')[0], cardId);
  };
}]);