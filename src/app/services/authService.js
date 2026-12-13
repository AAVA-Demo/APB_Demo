(function(){
'use strict';
angular.module('creditCardApp').service('authService',['$http','$window','$q',function($http,$window,$q){
const TOKEN_KEY='cc_session_token';
const USER_KEY='cc_user_id';
this.validateSession=function(){
const token=$window.sessionStorage.getItem(TOKEN_KEY);
const userId=$window.sessionStorage.getItem(USER_KEY);
if(token&&userId){
return $q.resolve({userId:userId,sessionToken:token,valid:true});
}
const mockToken='mock_token_'+Date.now();
const mockUserId='user_'+Math.floor(Math.random()*1000);
$window.sessionStorage.setItem(TOKEN_KEY,mockToken);
$window.sessionStorage.setItem(USER_KEY,mockUserId);
return $q.resolve({userId:mockUserId,sessionToken:mockToken,valid:true});
};
this.getAuthHeaders=function(){
const token=$window.sessionStorage.getItem(TOKEN_KEY);
return{'Authorization':'Bearer '+token,'Content-Type':'application/json'};
};
this.logout=function(){
$window.sessionStorage.removeItem(TOKEN_KEY);
$window.sessionStorage.removeItem(USER_KEY);
};
}]);
})();