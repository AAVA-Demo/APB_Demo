(function() {
'use strict';
angular.module('spendingAnalytics')
.service('TransactionDataService', ['$http', '$q', function($http, $q) {
var apiBase = '/api';
this.getCategorizedTransactions = function(filterCriteria) {
var params = {};
if (filterCriteria) {
if (filterCriteria.startDate) params.startDate = filterCriteria.startDate;
if (filterCriteria.endDate) params.endDate = filterCriteria.endDate;
if (filterCriteria.categories && filterCriteria.categories.length > 0) {
params.categories = filterCriteria.categories.join(',');
}
if (filterCriteria.cardIds && filterCriteria.cardIds.length > 0) {
params.cardIds = filterCriteria.cardIds.join(',');
}
}
return $http.get(apiBase + '/transactions/categorized', { params: params })
.then(function(response) {
return response.data;
})
.catch(function(error) {
console.error('Error fetching categorized transactions:', error);
return $q.reject(error);
});
};
}]);
})();