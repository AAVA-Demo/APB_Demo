angular.module('creditCardApp').service('TransactionSearchService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
  var service = this;
  service.search = function(filterParams) {
    var params = {};
    if (filterParams.cardId) params.cardId = filterParams.cardId;
    if (filterParams.startDate) params.startDate = filterParams.startDate;
    if (filterParams.endDate) params.endDate = filterParams.endDate;
    if (filterParams.minAmount) params.minAmount = filterParams.minAmount;
    if (filterParams.maxAmount) params.maxAmount = filterParams.maxAmount;
    if (filterParams.category) params.category = filterParams.category;
    if (filterParams.page) params.page = filterParams.page;
    if (filterParams.pageSize) params.pageSize = filterParams.pageSize;
    return $http.get(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.TRANSACTIONS, {params: params}).then(function(response) {
      return response.data;
    }).catch(function(error) {
      return $q.reject(error);
    });
  };
}]);