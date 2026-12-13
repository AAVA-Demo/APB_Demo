(function() {
'use strict';
angular.module('creditCardApp').factory('apiService', ['$http', '$q', function($http, $q) {
return {
get: function(url, params) {
return $http.get(url, {params: params}).then(function(response) {
return response.data;
}, function(error) {
return $q.reject(error);
});
},
post: function(url, data) {
return $http.post(url, data).then(function(response) {
return response.data;
}, function(error) {
return $q.reject(error);
});
}
};
}]);
})();