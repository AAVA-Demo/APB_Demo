(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
const self=this;
self.verifyAuth=function(){
const token=$window.sessionStorage.getItem('authToken');
if(!token){
const mockToken='mock-jwt-token-'+Date.now();
$window.sessionStorage.setItem('authToken',mockToken);
return $q.resolve(mockToken);
}
return $q.resolve(token);
};
self.logout=function(){
$window.sessionStorage.removeItem('authToken');
};
}]);
})();