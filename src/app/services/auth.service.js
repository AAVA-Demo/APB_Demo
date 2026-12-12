(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$http','$q',function($http,$q){
var service={validateSession:validateSession};
return service;
function validateSession(){
var deferred=$q.defer();
$http.get('/api/auth/session').then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
}]);
})();