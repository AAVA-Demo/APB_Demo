(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$window','$http',function($window,$http){
var factory={};
factory.getSessionToken=function(){
var token=$window.sessionStorage.getItem('sessionToken');
if(!token){
token='mock-session-token-'+Date.now();
$window.sessionStorage.setItem('sessionToken',token);
}
return token;
};
factory.setSessionToken=function(token){
$window.sessionStorage.setItem('sessionToken',token);
};
factory.clearSession=function(){
$window.sessionStorage.removeItem('sessionToken');
};
return factory;
}]);
})();