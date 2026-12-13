(function() {
'use strict';
angular.module('ccDashboardModule').service('TransactionService', ['ApiService', '$q', function(ApiService, $q) {
this.getMonthlySpend = function() {
return ApiService.get('/transactions/monthly').then(function(data) {
return data.totalSpend || 0;
}).catch(function(error) {
console.error('Error fetching monthly spend:', error);
return $q.reject(error);
});
};
this.getOutstandingAmount = function() {
return ApiService.get('/transactions/outstanding').then(function(data) {
return data.totalOutstanding || 0;
}).catch(function(error) {
console.error('Error fetching outstanding amount:', error);
return $q.reject(error);
});
};
}]);
})();