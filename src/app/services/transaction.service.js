(function() {
'use strict';
angular.module('creditCardApp').service('TransactionService', ['$http', '$q', 'ApiConfig', function($http, $q, ApiConfig) {
var firstPageCache = null;
this.getTransactions = function(cardId, page, pageSize) {
var params = {page: page || 1, size: pageSize || 20};
if (cardId) params.cardId = cardId;
if (page === 1 && !cardId && firstPageCache) {
return $q.resolve(firstPageCache);
}
return $http.get(ApiConfig.baseUrl + '/transactions', {params: params, timeout: ApiConfig.timeout}).then(function(response) {
var result = {
transactions: response.data.transactions.map(function(txn) {
return {
transactionId: txn.transactionId,
cardId: txn.cardId,
transactionDate: new Date(txn.transactionDate),
merchantName: txn.merchantName,
category: txn.category,
amount: txn.amount,
currency: txn.currency,
transactionType: txn.transactionType,
status: txn.status,
description: txn.description
};
}),
totalCount: response.data.totalCount,
pageNumber: response.data.pageNumber,
pageSize: response.data.pageSize,
hasMore: response.data.hasMore
};
if (page === 1 && !cardId) firstPageCache = result;
return result;
}, function(error) {
console.error('Error fetching transactions:', error);
return $q.reject(error);
});
};
this.clearCache = function() {
firstPageCache = null;
};
}]);
})();