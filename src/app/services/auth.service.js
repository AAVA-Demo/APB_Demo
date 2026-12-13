(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.validateSession=function(){
var token=$window.localStorage.getItem('authToken');
if(token){
return $q.resolve({userId:'user123',username:'Demo User',authToken:token});
}
var mockToken='mock-jwt-token-'+Date.now();
$window.localStorage.setItem('authToken',mockToken);
return $q.resolve({userId:'user123',username:'Demo User',authToken:mockToken});
};
self.getAuthToken=function(){
return $window.localStorage.getItem('authToken');
};
self.logout=function(){
$window.localStorage.removeItem('authToken');
};
}]);
AngularAuthService.$inject=['$http','$window','$q'];
})();