(function() {
'use strict';
angular.module('creditCardApp.dashboard').factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
const factory = {};
factory.getTransactionSummary = function() {
const deferred = $q.defer();
$http.get('/api/transactions/summary').then(function(response) {
deferred.resolve(response.data);
}).catch(function(error) {
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();