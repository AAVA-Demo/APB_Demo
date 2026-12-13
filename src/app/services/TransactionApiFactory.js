(function() {
'use strict';
angular.module('creditCardApp')
.factory('TransactionApiFactory', ['$http', '$q', function($http, $q) {
var baseUrl = '/api/transactions';
return {
getTransactions: function(startDate, endDate) {
var params = {};
if (startDate) params.start = startDate;
if (endDate) params.end = endDate;
return $http.get(baseUrl, { params: params })
.then(function(response) {
return response.data;
})
.catch(function(error) {
return $q.reject(error);
});
}
};
}]);
})();