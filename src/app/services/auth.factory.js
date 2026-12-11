(function(){
'use strict';
angular.module('creditCardApp')
.factory('AuthFactory',['$http','$window','$q',function($http,$window,$q){
var factory={};
factory.isAuthenticated=function(){
var token=$window.localStorage.getItem('authToken');
return!!token;
};
factory.validateSession=function(){
var deferred=$q.defer();
var token=$window.localStorage.getItem('authToken');
if(!token){
deferred.reject('No token found');
return deferred.promise;
}
$http.get('/api/auth/validate').then(function(response){
deferred.resolve(response.data);
},function(error){
$window.localStorage.removeItem('authToken');
deferred.reject(error);
});
return deferred.promise;
};
factory.setToken=function(token){
$window.localStorage.setItem('authToken',token);
};
factory.clearToken=function(){
$window.localStorage.removeItem('authToken');
};
return factory;
}]);
})();