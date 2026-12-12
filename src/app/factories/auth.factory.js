(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$window',function($window){
var factory={};
factory.getUserId=function(){
var userId=$window.localStorage.getItem('userId');
if(!userId){
userId='user123';
$window.localStorage.setItem('userId',userId);
}
return userId;
};
factory.getAuthToken=function(){
var token=$window.localStorage.getItem('authToken');
if(!token){
token='mock-jwt-token-'+Date.now();
$window.localStorage.setItem('authToken',token);
}
return token;
};
return factory;
}]);
})();