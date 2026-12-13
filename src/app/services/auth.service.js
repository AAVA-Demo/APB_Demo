(function(){
'use strict';
angular.module('app.services',[]).service('AuthService',AuthService);
AuthService.$inject=['$window'];
function AuthService($window){
var vm=this;
vm.validateSession=function(){
var token=$window.localStorage.getItem('authToken');
return!!token;
};
vm.getToken=function(){
return $window.localStorage.getItem('authToken');
};
vm.createMockSession=function(){
$window.localStorage.setItem('authToken','mock-jwt-token-'+Date.now());
};
vm.logout=function(){
$window.localStorage.removeItem('authToken');
};
}
})();