(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var vm=this;
vm.isAuthenticated=function(){
var token=$window.localStorage.getItem('authToken');
return!!token;
};
vm.authenticate=function(){
var token='demo-jwt-token-'+Date.now();
$window.localStorage.setItem('authToken',token);
return $q.resolve(token);
};
vm.getToken=function(){
return $window.localStorage.getItem('authToken');
};
vm.logout=function(){
$window.localStorage.removeItem('authToken');
};
}]);
})();