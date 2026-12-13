(function(){
'use strict';
angular.module('creditCardModule').service('AuthService',['$http','$window','$q',function($http,$window,$q){
var self=this;
self.login=function(credentials){
return $http.post('/api/auth/login',credentials).then(function(response){
if(response.data&&response.data.token){
$window.localStorage.setItem('authToken',response.data.token);
return response.data;
}
return $q.reject('Invalid login response');
}).catch(function(error){
console.error('Login error:',error);
return $q.reject(error);
});
};
self.logout=function(){
$window.localStorage.removeItem('authToken');
$window.location.href='#!/login';
};
self.getToken=function(){
return $window.localStorage.getItem('authToken');
};
self.isAuthenticated=function(){
return!!self.getToken();
};
}]);
})();