angular.module('creditCardApp').service('TransactionDataService', ['$http', '$q', function($http, $q) {
const API_BASE = '/api';
this.getRecentTransactions = function() {
return $http.get(API_BASE + '/transactions/recent').then(function(response) {
return response.data;
}).catch(function(error) {
console.error('Error fetching transactions:', error);
return $q.reject(error);
});
};
}]);