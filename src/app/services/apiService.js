(function() {
'use strict';
angular.module('creditCardApp').service('apiService', ['$http', '$q', function($http, $q) {
const BASE_URL = '/api';
this.get = function(endpoint, params) {
return $http({
method: 'GET',
url: BASE_URL + endpoint,
params: params
}).then(function(response) {
return response.data;
}).catch(function(error) {
return $q.reject(error);
});
};
this.post = function(endpoint, data) {
return $http({
method: 'POST',
url: BASE_URL + endpoint,
data: data
}).then(function(response) {
return response.data;
}).catch(function(error) {
return $q.reject(error);
});
};
}]);
})();