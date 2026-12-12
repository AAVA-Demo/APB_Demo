(function() {
'use strict';
angular.module('creditCardApp')
.service('TransactionService', ['$http', '$q', function($http, $q) {
this.getMonthlyTransactions = function() {
var now = new Date();
var firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
var lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
var params = {
period: 'current_month',
from: firstDay.toISOString(),
to: lastDay.toISOString()
};
return $http.get('/api/transactions', { params: params })
.then(function(response) {
var transactions = response.data;
var total = 0;
if (transactions && transactions.length > 0) {
transactions.forEach(function(txn) {
total += txn.amount || 0;
});
}
return total;
})
.catch(function(error) {
return $q.reject(error);
});
};
}]);
})();