(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$q',function($window,$q){
const TOKEN_KEY='cc_auth_token';
const USER_KEY='cc_user_id';
this.validateSession=function(){
const token=$window.localStorage.getItem(TOKEN_KEY);
const userId=$window.localStorage.getItem(USER_KEY);
if(token&&userId){
return $q.resolve({token:token,userId:userId});
}
const mockToken='mock_jwt_token_'+Date.now();
const mockUserId='user_'+Math.floor(Math.random()*1000);
$window.localStorage.setItem(TOKEN_KEY,mockToken);
$window.localStorage.setItem(USER_KEY,mockUserId);
return $q.resolve({token:mockToken,userId:mockUserId});
};
this.getToken=function(){
return $window.localStorage.getItem(TOKEN_KEY);
};
this.getUserId=function(){
return $window.localStorage.getItem(USER_KEY)||'user_123';
};
this.logout=function(){
$window.localStorage.removeItem(TOKEN_KEY);
$window.localStorage.removeItem(USER_KEY);
};
}]);
})();