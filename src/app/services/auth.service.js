(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window',function($window){
const self=this;
self.token=null;
self.initialize=function(){
self.token=$window.localStorage.getItem('authToken')||'mock-jwt-token-'+Date.now();
$window.localStorage.setItem('authToken',self.token);
};
self.getToken=function(){
return self.token;
};
self.isAuthenticated=function(){
return!!self.token;
};
}]);
})();