(function() {
'use strict';
angular.module('transactions').service('transactionService', ['$http', '$q', 'apiService', function($http, $q, apiService) {
this.getTransactions = function(page, pageSize, filters) {
var params = {
page: page || 1,
size: pageSize || 20
};
if (filters) {
if (filters.cardId) params.cardId = filters.cardId;
if (filters.startDate) params.startDate = filters.startDate;
if (filters.endDate) params.endDate = filters.endDate;
if (filters.merchant) params.merchant = filters.merchant;
if (filters.minAmount) params.minAmount = filters.minAmount;
if (filters.maxAmount) params.maxAmount = filters.maxAmount;
if (filters.category) params.category = filters.category;
}
return apiService.get('/transactions', params).then(function(response) {
return response.data;
}).catch(function(error) {
console.error('Error fetching transactions:', error);
return $q.reject(error);
});
};
this.getTransactionById = function(transactionId) {
return apiService.get('/transactions/' + transactionId).then(function(response) {
return response.data;
}).catch(function(error) {
console.error('Error fetching transaction details:', error);
return $q.reject(error);
});
};
}]);
})();