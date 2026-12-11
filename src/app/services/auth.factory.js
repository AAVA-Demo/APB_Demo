(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$window','$http','$q',function($window,$http,$q){
const TOKEN_KEY='cc_auth_token';
const factory={
isAuthenticated:function(){
const token=$window.localStorage.getItem(TOKEN_KEY);
return!!token;
},
getToken:function(){
return $window.localStorage.getItem(TOKEN_KEY);
},
setToken:function(token){
$window.localStorage.setItem(TOKEN_KEY,token);
},
clearToken:function(){
$window.localStorage.removeItem(TOKEN_KEY);
}
};
if(!factory.isAuthenticated()){
factory.setToken('demo-token-'+Date.now());
}
return factory;
}]);
})();