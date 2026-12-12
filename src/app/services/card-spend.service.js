(function() {
'use strict';
angular.module('creditCardApp').service('CardSpendService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
var self = this;
self.getCardSpend = function(cardId) {
var deferred = $q.defer();
$http.get(API_CONFIG.baseUrl + '/cards/' + cardId + '/spend', {headers: {'Authorization': 'Bearer ' + API_CONFIG.authToken}})
.then(function(response) {deferred.resolve(response.data);}, function(error) {deferred.reject(error);});
return deferred.promise;
};
}]);
})();