(function(){
'use strict';
angular.module('creditCardApp').factory('AuthenticationService',['$http','$window','$q',function($http,$window,$q){
var token=null;
function validateSession(){
var storedToken=$window.sessionStorage.getItem('authToken');
if(storedToken){
token=storedToken;
return $q.resolve(token);
}
return $http.get('/api/auth/validate').then(function(response){
token=response.data.token;
$window.sessionStorage.setItem('authToken',token);
return token;
},function(error){
$window.location.href='/login';
return $q.reject(error);
});
}
function getToken(){
return token||$window.sessionStorage.getItem('authToken');
}
function logout(){
$window.sessionStorage.removeItem('authToken');
token=null;
$window.location.href='/login';
}
return{validateSession:validateSession,getToken:getToken,logout:logout};
}]);
})();