(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',AuthService);
AuthService.$inject=['$http','$window','$q'];
function AuthService($http,$window,$q){
var vm=this;
vm.getToken=function(){
return $window.localStorage.getItem('authToken')||'mock-token-12345';
};
vm.setToken=function(token){
$window.localStorage.setItem('authToken',token);
};
vm.isAuthenticated=function(){
return !!vm.getToken();
};
vm.validateSession=function(){
var deferred=$q.defer();
if(vm.isAuthenticated()){
deferred.resolve(true);
}else{
deferred.reject('Not authenticated');
}
return deferred.promise;
};
}
})();