(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$http','$window','$q',function($http,$window,$q){
var authToken=null;
var userId=null;
function init(){
var stored=$window.localStorage.getItem('authToken');
if(stored){
authToken=stored;
userId=$window.localStorage.getItem('userId')||'user123';
}else{
authToken='mock-token-'+Date.now();
userId='user123';
$window.localStorage.setItem('authToken',authToken);
$window.localStorage.setItem('userId',userId);
}
}
init();
return{
validateAuth:function(){
var deferred=$q.defer();
if(authToken){
deferred.resolve({userId:userId,authToken:authToken});
}else{
deferred.reject('Not authenticated');
}
return deferred.promise;
},
getUserId:function(){
return userId;
},
getAuthToken:function(){
return authToken;
}
};
}]);
})();