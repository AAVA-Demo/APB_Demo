(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var vm=this;
vm.validateSession=function(){
var deferred=$q.defer();
var token=$window.sessionStorage.getItem('authToken');
if(token){
$http.defaults.headers.common['Authorization']='Bearer '+token;
deferred.resolve(true);
}else{
deferred.reject('No auth token');
}
return deferred.promise;
};
vm.setToken=function(token){
$window.sessionStorage.setItem('authToken',token);
$http.defaults.headers.common['Authorization']='Bearer '+token;
};
vm.clearToken=function(){
$window.sessionStorage.removeItem('authToken');
delete $http.defaults.headers.common['Authorization'];
};
}]);
})();