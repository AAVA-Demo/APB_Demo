(function() {
'use strict';
angular.module('transactionManagement')
.service('TransactionService', ['$http', '$q', function($http, $q) {
var apiBase = '/api';
this.getTransactions = function(paginationConfig, filterCriteria) {
var params = {
page: paginationConfig.currentPage,
size: paginationConfig.pageSize
};
if (filterCriteria && filterCriteria.cardId) {
params.cardId = filterCriteria.cardId;
}
if (filterCriteria && filterCriteria.startDate) {
params.startDate = filterCriteria.startDate;
}
if (filterCriteria && filterCriteria.endDate) {
params.endDate = filterCriteria.endDate;
}
return $http.get(apiBase + '/transactions', { params: params })
.then(function(response) {
return response.data;
})
.catch(function(error) {
console.error('Error fetching transactions:', error);
return $q.reject(error);
});
};
}]);
})();