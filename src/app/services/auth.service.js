(function(){
'use strict';
angular.module('creditCardApp').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.validateSession=function(){
var token=$window.sessionStorage.getItem('authToken');
if(token){
return $q.resolve({valid:true,token:token});
}
return $q.reject({valid:false});
};
self.login=function(credentials){
return $http.post('/api/auth/login',credentials).then(function(response){
if(response.data&&response.data.token){
$window.sessionStorage.setItem('authToken',response.data.token);
return response.data;
}
return $q.reject('Invalid credentials');
});
};
self.logout=function(){
$window.sessionStorage.removeItem('authToken');
};
self.getToken=function(){
return $window.sessionStorage.getItem('authToken');
};
}]);
})();