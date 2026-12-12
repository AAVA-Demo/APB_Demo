(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window',function($http,$window){
var token=null;
this.setToken=function(t){token=t;$window.localStorage.setItem('authToken',t);};
this.getToken=function(){if(!token){token=$window.localStorage.getItem('authToken');}return token;};
this.clearToken=function(){token=null;$window.localStorage.removeItem('authToken');};
this.isAuthenticated=function(){return!!this.getToken();};
}]);
})();