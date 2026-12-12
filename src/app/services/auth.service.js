(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',AuthService);
AuthService.$inject=['$http','$window','$q'];
function AuthService($http,$window,$q){
const vm=this;
vm.validateUser=validateUser;
vm.isAuthenticated=isAuthenticated;
vm.getUserId=getUserId;
const mockUser={userId:'user123',token:'mock-jwt-token',name:'John Doe'};
function validateUser(){
const deferred=$q.defer();
if($window.sessionStorage.getItem('authToken')){
deferred.resolve(mockUser);
}else{
$window.sessionStorage.setItem('authToken',mockUser.token);
$window.sessionStorage.setItem('userId',mockUser.userId);
deferred.resolve(mockUser);
}
return deferred.promise;
}
function isAuthenticated(){
return!!$window.sessionStorage.getItem('authToken');
}
function getUserId(){
return $window.sessionStorage.getItem('userId')||mockUser.userId;
}
}
})();