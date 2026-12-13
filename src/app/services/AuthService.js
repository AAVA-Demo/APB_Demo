(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window','$http',function($window,$http){
const TOKEN_KEY='cc_auth_token';
this.authenticate=function(){
const token='mock_jwt_token_'+Date.now();
$window.localStorage.setItem(TOKEN_KEY,token);
return token;
};
this.getToken=function(){
return $window.localStorage.getItem(TOKEN_KEY)||this.authenticate();
};
this.isAuthenticated=function(){
return!!this.getToken();
};
this.logout=function(){
$window.localStorage.removeItem(TOKEN_KEY);
};
}]);
})();