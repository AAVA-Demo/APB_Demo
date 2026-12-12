angular.module('creditCardApp').service('TransactionService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
  var service = this;
  var cache = $cacheFactory('transactionCache');
  service.getAllTransactions = function(params) {
    var cacheKey = JSON.stringify(params);
    var cached = cache.get(cacheKey);
    if (cached) {
      return $q.resolve(cached);
    }
    return $http.get(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.TRANSACTIONS, {params: params}).then(function(response) {
      cache.put(cacheKey, response.data);
      return response.data;
    }).catch(function(error) {
      return $q.reject(error);
    });
  };
  service.getTransactionById = function(transactionId) {
    return $http.get(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.TRANSACTIONS + '/' + transactionId).then(function(response) {
      return response.data;
    }).catch(function(error) {
      return $q.reject(error);
    });
  };
  service.getTransactionsByCard = function(cardId, params) {
    params = params || {};
    params.cardId = cardId;
    return service.getAllTransactions(params);
  };
  service.clearCache = function() {
    cache.removeAll();
  };
}]);