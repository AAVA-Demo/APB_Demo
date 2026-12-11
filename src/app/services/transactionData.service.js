(function() {
'use strict';
angular.module('creditCardApp')
.service('TransactionDataService', ['$http', 'API_BASE_URL', function($http, API_BASE_URL) {
this.getTransactions = function(dateRange) {
const params = {};
if (dateRange && dateRange.from) params.from = dateRange.from;
if (dateRange && dateRange.to) params.to = dateRange.to;
return $http.get(API_BASE_URL + '/transactions', { params: params, cache: true })
.then(function(response) {
return response.data;
});
};
}]);
})();