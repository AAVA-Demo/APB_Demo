(function(){
'use strict';
angular.module('creditCardApp').factory('authService',['$window','$q','$http',function($window,$q,$http){
const TOKEN_KEY='cc_auth_token';
const USER_KEY='cc_user_id';
return{
getToken:function(){
return $window.localStorage.getItem(TOKEN_KEY)||'mock-token-12345';
},
getUserId:function(){
return $window.localStorage.getItem(USER_KEY)||'user-001';
},
validateUser:function(){
const deferred=$q.defer();
const token=this.getToken();
if(token){
deferred.resolve({valid:true,token:token});
}else{
deferred.reject({valid:false,error:'No token found'});
}
return deferred.promise;
},
setToken:function(token){
$window.localStorage.setItem(TOKEN_KEY,token);
},
setUserId:function(userId){
$window.localStorage.setItem(USER_KEY,userId);
},
clearAuth:function(){
$window.localStorage.removeItem(TOKEN_KEY);
$window.localStorage.removeItem(USER_KEY);
}
};
}]);
})();