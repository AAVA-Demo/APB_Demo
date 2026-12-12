(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http','$q',function($window,$http,$q){
const TOKEN_KEY='cc_auth_token';
const USER_KEY='cc_user_id';
this.isAuthenticated=function(){
const token=$window.sessionStorage.getItem(TOKEN_KEY);
const userId=$window.sessionStorage.getItem(USER_KEY);
if(token&&userId){return{authenticated:true,userId:userId,token:token};}
const mockUserId='user_'+Math.random().toString(36).substr(2,9);
const mockToken='mock_jwt_'+Math.random().toString(36).substr(2,16);
$window.sessionStorage.setItem(TOKEN_KEY,mockToken);
$window.sessionStorage.setItem(USER_KEY,mockUserId);
return{authenticated:true,userId:mockUserId,token:mockToken};
};
this.getToken=function(){
return $window.sessionStorage.getItem(TOKEN_KEY);
};
this.getUserId=function(){
return $window.sessionStorage.getItem(USER_KEY);
};
this.logout=function(){
$window.sessionStorage.removeItem(TOKEN_KEY);
$window.sessionStorage.removeItem(USER_KEY);
};
}]);
})();