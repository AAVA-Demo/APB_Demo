(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$window','$http',function($window,$http){
const TOKEN_KEY='cc_auth_token';
const USER_KEY='cc_user_id';
return{
initSession:function(){
const token=$window.localStorage.getItem(TOKEN_KEY);
if(!token){
const mockToken='mock_token_'+Date.now();
const mockUserId='user_123';
$window.localStorage.setItem(TOKEN_KEY,mockToken);
$window.localStorage.setItem(USER_KEY,mockUserId);
}
},
getToken:function(){
return $window.localStorage.getItem(TOKEN_KEY);
},
getUserId:function(){
return $window.localStorage.getItem(USER_KEY);
},
setAuthHeader:function(config){
const token=this.getToken();
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
}
};
}]);
})();