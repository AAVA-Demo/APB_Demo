(function() {
'use strict';
angular.module('transactionManagement')
.service('CreditCardService', ['$http', '$q', function($http, $q) {
var apiBase = '/api';
var cardCache = null;
this.getAllCards = function(forceRefresh) {
if (cardCache && !forceRefresh) {
return $q.resolve(cardCache);
}
return $http.get(apiBase + '/cards')
.then(function(response) {
cardCache = response.data;
return cardCache;
})
.catch(function(error) {
console.error('Error fetching credit cards:', error);
return $q.reject(error);
});
};
this.clearCache = function() {
cardCache = null;
};
}]);
})();