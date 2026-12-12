(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',AuthService);
AuthService.$inject=['$http','$window','$q'];
function AuthService($http,$window,$q){
var vm=this;
var TOKEN_KEY='cc_auth_token';
var USER_ID='demo_user_123';
vm.authenticate=function(username,password){
var deferred=$q.defer();
var mockToken='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo';
$window.localStorage.setItem(TOKEN_KEY,mockToken);
$window.localStorage.setItem('userId',USER_ID);
deferred.resolve({token:mockToken,userId:USER_ID});
return deferred.promise;
};
vm.getToken=function(){
return $window.localStorage.getItem(TOKEN_KEY);
};
vm.getUserId=function(){
return $window.localStorage.getItem('userId')||USER_ID;
};
vm.isAuthenticated=function(){
return!!vm.getToken();
};
vm.logout=function(){
$window.localStorage.removeItem(TOKEN_KEY);
$window.localStorage.removeItem('userId');
};
}
})();