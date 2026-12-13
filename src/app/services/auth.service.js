(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http','API_CONFIG','StorageUtil',function($window,$http,API_CONFIG,StorageUtil){
const TOKEN_KEY='auth_token';
const USER_KEY='user_data';
this.isAuthenticated=function(){
const token=StorageUtil.getItem(TOKEN_KEY);
return!!token;
};
this.getToken=function(){
return StorageUtil.getItem(TOKEN_KEY);
};
this.setToken=function(token){
StorageUtil.setItem(TOKEN_KEY,token);
};
this.login=function(){
const mockToken='mock_jwt_token_'+Date.now();
this.setToken(mockToken);
StorageUtil.setItem(USER_KEY,JSON.stringify({userId:'user123',name:'John Doe'}));
return Promise.resolve({token:mockToken});
};
this.logout=function(){
StorageUtil.removeItem(TOKEN_KEY);
StorageUtil.removeItem(USER_KEY);
$window.location.href='#!/login';
};
this.getUserData=function(){
const userData=StorageUtil.getItem(USER_KEY);
return userData?JSON.parse(userData):null;
};
}]);
})();