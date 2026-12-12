(function() {
'use strict';
angular.module('creditCardApp').service('apiService', ['$http', function($http) {
var baseUrl = '/api';
this.get = function(endpoint, params) {
return $http({
method: 'GET',
url: baseUrl + endpoint,
params: params
});
};
this.post = function(endpoint, data) {
return $http({
method: 'POST',
url: baseUrl + endpoint,
data: data
});
};
}]);
})();