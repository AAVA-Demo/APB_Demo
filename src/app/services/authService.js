(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
const self=this;
self.currentUser=null;
self.isAuthenticated=function(){
const token=$window.sessionStorage.getItem('authToken');
return !!token;
};
self.validateSession=function(){
if(!self.isAuthenticated()){
return $q.reject('Not authenticated');
}
return $q.resolve(true);
};
self.getUserId=function(){
return $window.sessionStorage.getItem('userId')||'user123';
};
self.setAuthToken=function(token){
$window.sessionStorage.setItem('authToken',token);
};
self.logout=function(){
$window.sessionStorage.removeItem('authToken');
$window.sessionStorage.removeItem('userId');
self.currentUser=null;
};
if(!self.isAuthenticated()){
self.setAuthToken('mock-jwt-token');
$window.sessionStorage.setItem('userId','user123');
}
}]);
})();