(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var token=null;
this.getToken=function(){
if(token){
return $q.resolve(token);
}
var storedToken=$window.sessionStorage.getItem('authToken');
if(storedToken){
token=storedToken;
return $q.resolve(token);
}
return $http.get('/api/auth/token').then(function(response){
token=response.data.token;
$window.sessionStorage.setItem('authToken',token);
return token;
});
};
this.validateSession=function(){
return this.getToken().then(function(t){
return !!t;
});
};
}]);
})();