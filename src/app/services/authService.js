(function(){
'use strict';
angular.module('creditCardApp')
.service('authService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.validateToken=function(){
var token=$window.sessionStorage.getItem('authToken');
if(!token){
return $q.reject('No token found');
}
return $http.get('/api/auth/validate').then(function(response){
return response.data;
},function(error){
$window.sessionStorage.removeItem('authToken');
return $q.reject(error);
});
};
self.getToken=function(){
return $window.sessionStorage.getItem('authToken');
};
self.setToken=function(token){
$window.sessionStorage.setItem('authToken',token);
};
}]);
})();