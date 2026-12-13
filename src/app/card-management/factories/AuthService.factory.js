(function(){
'use strict';
angular.module('cardManagement').factory('AuthService',['$http','$window',function($http,$window){
var service={validateSession:validateSession,isAuthenticated:isAuthenticated,getUserId:getUserId};
return service;
function validateSession(){
var token=$window.localStorage.getItem('authToken');
return !!token;
}
function isAuthenticated(){
return validateSession();
}
function getUserId(){
return $window.localStorage.getItem('userId')||'user123';
}
}]);
})();