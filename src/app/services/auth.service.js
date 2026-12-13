(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.validateSession=function(){
var deferred=$q.defer();
var token=$window.sessionStorage.getItem('authToken');
if(!token){
token='mock-token-'+Date.now();
$window.sessionStorage.setItem('authToken',token);
}
$http.get('/api/auth/validate',{headers:{Authorization:'Bearer '+token}}).then(function(response){
deferred.resolve(response.data);
},function(error){
if(error.status===401){
$window.location.href='#!/login';
}
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();