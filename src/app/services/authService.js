(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.isAuthenticated=function(){
var token=$window.sessionStorage.getItem('authToken');
return!!token;
};
self.login=function(credentials){
var deferred=$q.defer();
$http.post('/api/auth/login',credentials).then(function(response){
$window.sessionStorage.setItem('authToken',response.data.token);
$window.sessionStorage.setItem('userId',response.data.userId);
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.logout=function(){
$window.sessionStorage.removeItem('authToken');
$window.sessionStorage.removeItem('userId');
};
self.getUserId=function(){
return $window.sessionStorage.getItem('userId');
};
if(!self.isAuthenticated()){
var mockToken='mock-jwt-token-'+Date.now();
$window.sessionStorage.setItem('authToken',mockToken);
$window.sessionStorage.setItem('userId','user123');
}
}]);
})();