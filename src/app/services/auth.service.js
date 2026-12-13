(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$window',function($window){
const TOKEN_KEY='cc_auth_token';
return{
getToken:function(){return $window.localStorage.getItem(TOKEN_KEY)||'mock-jwt-token';},
setToken:function(token){$window.localStorage.setItem(TOKEN_KEY,token);},
getUserId:function(){return 'user-123';}
};
}]);
})();