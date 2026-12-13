(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window',function($window){
var token='demo-token-12345';
this.isAuthenticated=function(){return!!token;};
this.getToken=function(){return token;};
this.setToken=function(newToken){token=newToken;$window.sessionStorage.setItem('authToken',newToken);};
this.clearToken=function(){token=null;$window.sessionStorage.removeItem('authToken');};
if($window.sessionStorage.getItem('authToken')){token=$window.sessionStorage.getItem('authToken');}
}]);
})();