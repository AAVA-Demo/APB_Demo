angular.module('creditCardApp').service('TrendAnalyticsService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
  var service = this;
  service.getMonthlyTrends = function(params) {
    return $http.get(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.ANALYTICS_TRENDS, {params: params}).then(function(response) {
      return response.data;
    }).catch(function(error) {
      return $q.reject(error);
    });
  };
}]);