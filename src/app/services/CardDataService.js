angular.module('creditCardApp').service('CardDataService', ['$http', '$q', function($http, $q) {
const API_BASE = '/api';
this.getCards = function() {
return $http.get(API_BASE + '/cards').then(function(response) {
return response.data;
}).catch(function(error) {
console.error('Error fetching cards:', error);
return $q.reject(error);
});
};
}]);