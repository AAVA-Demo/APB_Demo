(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window',function($http,$window){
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
vm.getAuthHeaders=function(){
return {'Authorization':'Bearer '+vm.getToken(),'Content-Type':'application/json'};
};
}]);
})();