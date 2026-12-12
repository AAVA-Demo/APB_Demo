angular.module('creditCardApp').service('CardAnalyticsService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
  var service = this;
  service.getCardSpendAnalysis = function(cardId, params) {
    params = params || {};
    params.cardId = cardId;
    return $http.get(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.ANALYTICS_CARD, {params: params}).then(function(response) {
      return response.data;
    }).catch(function(error) {
      return $q.reject(error);
    });
  };
}]);