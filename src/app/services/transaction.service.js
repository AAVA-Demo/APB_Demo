(function() {
'use strict';
angular.module('creditCardApp').service('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
var self = this;
self.getMonthlySpend = function() {
var deferred = $q.defer();
$http.get(API_CONFIG.baseUrl + '/transactions/summary', {headers: {'Authorization': 'Bearer ' + API_CONFIG.authToken}})
.then(function(response) {deferred.resolve(response.data);}, function(error) {deferred.reject(error);});
return deferred.promise;
};
}]);
})();