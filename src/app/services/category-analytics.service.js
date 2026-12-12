angular.module('creditCardApp').service('CategoryAnalyticsService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
  var service = this;
  service.getCategorySpend = function(params) {
    return $http.get(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.ANALYTICS_CATEGORY, {params: params}).then(function(response) {
      var data = response.data;
      var total = data.reduce(function(sum, cat) { return sum + cat.totalAmount; }, 0);
      return data.map(function(cat) {
        cat.percentage = total > 0 ? ((cat.totalAmount / total) * 100).toFixed(2) : 0;
        return cat;
      });
    }).catch(function(error) {
      return $q.reject(error);
    });
  };
}]);