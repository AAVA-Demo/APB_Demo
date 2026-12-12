angular.module('creditCardApp').service('CardService', ['$http', '$q', function($http, $q) {
const API_BASE = '/api';
this.getCardById = function(cardId) {
return $http.get(API_BASE + '/cards/' + cardId).then(function(response) {
return response.data;
}).catch(function(error) {
console.error('Error fetching card:', error);
return $q.reject(error);
});
};
this.getAllCards = function() {
return $http.get(API_BASE + '/cards').then(function(response) {
return response.data;
}).catch(function(error) {
console.error('Error fetching cards:', error);
return $q.reject(error);
});
};
}]);