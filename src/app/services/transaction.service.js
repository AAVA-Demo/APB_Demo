(function() {
'use strict';
angular.module('creditCardApp').service('TransactionService', ['$http', '$q', function($http, $q) {
const API_BASE = '/api';
this.getTransactions = function(page, size, filters) {
let params = {page: page || 1, size: size || 20};
if (filters) {
if (filters.cardId) params.cardId = filters.cardId;
if (filters.category) params.category = filters.category;
if (filters.startDate) params.startDate = filters.startDate;
if (filters.endDate) params.endDate = filters.endDate;
if (filters.searchText) params.searchText = filters.searchText;
if (filters.minAmount) params.minAmount = filters.minAmount;
if (filters.maxAmount) params.maxAmount = filters.maxAmount;
}
return $http.get(`${API_BASE}/transactions`, {params: params}).then(response => response.data).catch(err => {
console.error('Error fetching transactions:', err);
return $q.reject(err);
});
};
this.getTransactionById = function(id) {
return $http.get(`${API_BASE}/transactions/${id}`).then(response => response.data).catch(err => {
console.error('Error fetching transaction:', err);
return $q.reject(err);
});
};
}]);
})();