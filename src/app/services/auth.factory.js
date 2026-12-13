(function(){
'use strict';
angular.module('creditCardApp')
.factory('AuthFactory',['$http','$window','$q','API_ENDPOINTS',function($http,$window,$q,API_ENDPOINTS){
var factory={};
factory.getSession=function(){
var deferred=$q.defer();
var token=$window.sessionStorage.getItem('authToken');
if(token){
var session={
userId:$window.sessionStorage.getItem('userId')||'user123',
userName:$window.sessionStorage.getItem('userName')||'Demo User',
authToken:token,
sessionExpiry:new Date(Date.now()+3600000)
};
deferred.resolve(session);
}else{
var mockToken='mock-jwt-token-'+Date.now();
$window.sessionStorage.setItem('authToken',mockToken);
$window.sessionStorage.setItem('userId','user123');
$window.sessionStorage.setItem('userName','Demo User');
deferred.resolve({
userId:'user123',
userName:'Demo User',
authToken:mockToken,
sessionExpiry:new Date(Date.now()+3600000)
});
}
return deferred.promise;
};
return factory;
}]);
})();