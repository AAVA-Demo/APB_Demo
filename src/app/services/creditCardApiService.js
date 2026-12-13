(function() {
'use strict';
angular.module('creditCardApp').factory('creditCardApiService', ['$http', '$q', function($http, $q) {
var baseUrl = '/api/creditcards';
return {
fetchAllCards: function() {
return $http.get(baseUrl + '/summary').then(function(response) {
return response.data;
}, function(error) {
return $q.reject(error);
});
},
fetchCardById: function(cardId) {
return $http.get(baseUrl + '/' + cardId).then(function(response) {
return response.data;
}, function(error) {
return $q.reject(error);
});
}
};
}]);
})();