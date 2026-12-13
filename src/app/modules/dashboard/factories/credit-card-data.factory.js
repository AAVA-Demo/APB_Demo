(function() {
'use strict';
angular.module('creditCardApp.dashboard').factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
const factory = {};
factory.getAllCardBalances = function() {
const deferred = $q.defer();
$http.get('/api/cards/balances').then(function(response) {
deferred.resolve(response.data);
}).catch(function(error) {
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();