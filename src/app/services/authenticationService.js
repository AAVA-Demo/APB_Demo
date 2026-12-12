(function(){
'use strict';
angular.module('creditCardApp')
.service('authenticationService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.isAuthenticated=function(){
var token=$window.sessionStorage.getItem('authToken');
return!!token;
};
self.validateSession=function(){
var token=$window.sessionStorage.getItem('authToken');
if(!token){
return $q.reject('No session');
}
return $http.get('/api/auth/session').then(function(response){
return response.data;
});
};
self.logout=function(){
$window.sessionStorage.removeItem('authToken');
};
}]);
})();