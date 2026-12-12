(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',AuthService);
AuthService.$inject=['$window','$http','API_ENDPOINTS'];
function AuthService($window,$http,API_ENDPOINTS){
const TOKEN_KEY='cc_auth_token';
const USER_KEY='cc_user_id';
this.isAuthenticated=function(){
return!!$window.localStorage.getItem(TOKEN_KEY);
};
this.getToken=function(){
return $window.localStorage.getItem(TOKEN_KEY);
};
this.setToken=function(token){
$window.localStorage.setItem(TOKEN_KEY,token);
};
this.getUserId=function(){
return $window.localStorage.getItem(USER_KEY)||'user123';
};
this.setUserId=function(userId){
$window.localStorage.setItem(USER_KEY,userId);
};
this.logout=function(){
$window.localStorage.removeItem(TOKEN_KEY);
$window.localStorage.removeItem(USER_KEY);
};
if(!this.isAuthenticated()){
this.setToken('demo_token_'+Date.now());
this.setUserId('user123');
}
}
})();