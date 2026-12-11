(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',AuthFactory);
AuthFactory.$inject=['$http','$q','$window','API_CONFIG'];
function AuthFactory($http,$q,$window,API_CONFIG){
var factory={
verifyUser:verifyUser,
getToken:getToken,
setToken:setToken
};
return factory;
function verifyUser(){
var token=getToken();
if(!token){
return $q.reject('No authentication token found');
}
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.authVerify;
return $http.get(url,{headers:{Authorization:'Bearer '+token}}).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
}
function getToken(){
return $window.sessionStorage.getItem('authToken');
}
function setToken(token){
$window.sessionStorage.setItem('authToken',token);
}
}
})();