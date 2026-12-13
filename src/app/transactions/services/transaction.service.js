(function() {
'use strict';
angular.module('app.transactions').service('TransactionServiceModule', ['$http', '$q', function($http, $q) {
const API_BASE = '/api';
this.getTransactions = function(page, size, filters) {
let params = {page: page || 1, size: size || 20};
if (filters) Object.assign(params, filters);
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