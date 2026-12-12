(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http',function($window,$http){
var self=this;
self.validateSession=function(){
var token=$window.sessionStorage.getItem('authToken');
if(!token){
token='mock-jwt-token-'+Date.now();
$window.sessionStorage.setItem('authToken',token);
}
return token;
};
self.getAuthHeader=function(){
return{'Authorization':'Bearer '+self.validateSession()};
};
}]);
})();