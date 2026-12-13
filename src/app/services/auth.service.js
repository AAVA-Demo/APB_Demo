(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',AuthService);
AuthService.$inject=['$http','$window','$q'];
function AuthService($http,$window,$q){
var vm=this;
vm.getToken=function(){return $window.localStorage.getItem('authToken')||'mock-jwt-token';};
vm.setToken=function(token){$window.localStorage.setItem('authToken',token);};
vm.removeToken=function(){$window.localStorage.removeItem('authToken');};
vm.isAuthenticated=function(){return!!vm.getToken();};
}
})();