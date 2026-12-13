(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$window',function($window){
var self=this;
self.getUserId=function(){
var token=$window.sessionStorage.getItem('authToken');
if(token){
try{
var payload=JSON.parse(atob(token.split('.')[1]));
return payload.userId||'user123';
}catch(e){
return'user123';
}
}
return'user123';
};
self.getSessionToken=function(){
return $window.sessionStorage.getItem('authToken')||'mock-token-12345';
};
self.getUserName=function(){
return'John Doe';
};
}]);
})();