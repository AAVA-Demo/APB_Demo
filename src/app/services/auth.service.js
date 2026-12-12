(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window',function($window){
var vm=this;
vm.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-jwt-token-12345';
};
vm.setToken=function(token){
$window.localStorage.setItem('authToken',token);
};
vm.isAuthenticated=function(){
return !!vm.getToken();
};
vm.logout=function(){
$window.localStorage.removeItem('authToken');
};
}]);
})();