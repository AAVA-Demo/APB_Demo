(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$http','$window',function($http,$window){
var token=null;
return{
getToken:function(){
if(!token){
token=$window.localStorage.getItem('authToken')||'mock-jwt-token-12345';
}
return token;
},
setToken:function(t){
token=t;
$window.localStorage.setItem('authToken',t);
},
getUserId:function(){
return'user-001';
}
};
}]);
})();