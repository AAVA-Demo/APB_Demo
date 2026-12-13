(function() {
'use strict';
angular.module('creditCardApp').service('ApiService', ['$http', '$q', function($http, $q) {
const BASE_URL = '/api';
this.get = function(endpoint) {
return $http.get(BASE_URL + endpoint).then(function(response) {
return response.data;
}, function(error) {
return $q.reject(error);
});
};
this.post = function(endpoint, data) {
return $http.post(BASE_URL + endpoint, data).then(function(response) {
return response.data;
}, function(error) {
return $q.reject(error);
});
};
}]);
})();