(function() {
'use strict';
angular.module('creditCardApp')
.factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
var cache = null;
var cacheTimestamp = null;
var CACHE_TTL = 300000;
function getAllCards() {
var now = new Date().getTime();
if (cache && cacheTimestamp && (now - cacheTimestamp < CACHE_TTL)) {
return $q.resolve(cache);
}
return $http.get('/api/cards')
.then(function(response) {
cache = response.data;
cacheTimestamp = now;
return cache;
})
.catch(function(error) {
return $q.reject(error);
});
}
function clearCache() {
cache = null;
cacheTimestamp = null;
}
return {
getAllCards: getAllCards,
clearCache: clearCache
};
}]);
})();