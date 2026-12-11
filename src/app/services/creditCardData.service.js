(function() {
'use strict';
angular.module('creditCardApp')
.service('CreditCardDataService', ['$http', '$q', 'API_BASE_URL', function($http, $q, API_BASE_URL) {
const cache = {};
this.getAllCards = function() {
if (cache.allCards) {
return $q.resolve(cache.allCards);
}
return $http.get(API_BASE_URL + '/cards')
.then(function(response) {
cache.allCards = response.data;
return response.data;
});
};
this.getCardsByIds = function(cardIds) {
const ids = cardIds.join(',');
return $http.get(API_BASE_URL + '/cards?ids=' + ids)
.then(function(response) {
return response.data;
});
};
this.getTransactions = function(params) {
return $http.get(API_BASE_URL + '/transactions', { params: params })
.then(function(response) {
return response.data;
});
};
this.getCardUsage = function(cardId) {
return $http.get(API_BASE_URL + '/cards/' + cardId + '/usage')
.then(function(response) {
return response.data;
});
};
this.clearCache = function() {
cache.allCards = null;
};
}]);
})();